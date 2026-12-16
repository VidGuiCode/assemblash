//! Synchronous native dialogs. All backing buffers live on the calling thread
//! until TaskDialogIndirect returns. Only an explicit click writes clipboard data.

use super::wide;
use std::ptr::null_mut;
use std::sync::atomic::{AtomicBool, Ordering};
use windows_sys::Win32::{
    Foundation::{GlobalFree, HWND},
    System::{
        DataExchange::{CloseClipboard, EmptyClipboard, OpenClipboard, SetClipboardData},
        LibraryLoader::GetModuleHandleW,
        Memory::{GlobalAlloc, GlobalLock, GlobalUnlock, GMEM_MOVEABLE},
        Ole::CF_UNICODETEXT,
    },
    UI::{Controls::*, WindowsAndMessaging::SendMessageW},
};

const FIRST: i32 = 100;
const COPY: i32 = 99;
const ICON: usize = 1;

struct Context<'a> {
    text: Option<Vec<u16>>,
    done: Option<&'a AtomicBool>,
}

/// Show the available actions and an optional copy button. Escape returns None.
pub fn choose(
    heading: &str,
    body: &str,
    actions: &[&str],
    copy: Option<(&str, &str)>,
) -> Option<usize> {
    show(heading, body, actions, copy, None)
}

/// Use a native message loop on a slow launch. The worker signals completion.
pub fn starting(heading: &str, hide: &str, done: &AtomicBool) {
    show(heading, "", &[hide], None, Some(done));
}

#[allow(unsafe_code)]
fn show(
    heading: &str,
    body: &str,
    actions: &[&str],
    copy: Option<(&str, &str)>,
    done: Option<&AtomicBool>,
) -> Option<usize> {
    let title = wide("Assemblash");
    let heading = wide(heading);
    let body = wide(body);
    let context = Context {
        text: copy.map(|(_, text)| wide(text)),
        done,
    };
    let labels: Vec<_> = actions
        .iter()
        .copied()
        .chain(copy.map(|(label, _)| label))
        .map(wide)
        .collect();
    let buttons: Vec<_> = labels
        .iter()
        .enumerate()
        .map(|(index, label)| TASKDIALOG_BUTTON {
            nButtonID: if index == actions.len() {
                COPY
            } else {
                FIRST + index as i32
            },
            pszButtonText: label.as_ptr(),
        })
        .collect();
    let mut flags = TDF_ALLOW_DIALOG_CANCELLATION | TDF_CAN_BE_MINIMIZED;
    if done.is_some() {
        flags |= TDF_CALLBACK_TIMER | TDF_SHOW_MARQUEE_PROGRESS_BAR;
    }
    let config = TASKDIALOGCONFIG {
        cbSize: size_of::<TASKDIALOGCONFIG>() as u32,
        // SAFETY: null requests a borrowed handle to this executable.
        hInstance: unsafe { GetModuleHandleW(std::ptr::null()) },
        // MAKEINTRESOURCEW encodes an integer identifier in the low word.
        Anonymous1: TASKDIALOGCONFIG_0 {
            pszMainIcon: ICON as *const u16,
        },
        dwFlags: flags,
        pszWindowTitle: title.as_ptr(),
        pszMainInstruction: heading.as_ptr(),
        pszContent: body.as_ptr(),
        cButtons: buttons.len() as u32,
        pButtons: buttons.as_ptr(),
        nDefaultButton: FIRST,
        pfCallback: Some(notify),
        lpCallbackData: std::ptr::from_ref(&context) as isize,
        ..Default::default()
    };
    let mut selected = 0;
    // SAFETY: every referenced string and the callback context outlive this
    // synchronous modal call. The unused outputs are optional.
    let result = unsafe { TaskDialogIndirect(&config, &mut selected, null_mut(), null_mut()) };
    let index = selected.checked_sub(FIRST)? as usize;
    (result >= 0 && index < actions.len()).then_some(index)
}

#[allow(unsafe_code)]
unsafe extern "system" fn notify(
    window: HWND,
    message: u32,
    param: usize,
    _: isize,
    data: isize,
) -> i32 {
    // SAFETY: show passes a valid Context pointer for this entire callback.
    let context = unsafe { &*(data as *const Context<'_>) };
    if message == TDN_CREATED as u32 && context.done.is_some() {
        // SAFETY: the dialog owns window. This message has no pointer arguments.
        unsafe { SendMessageW(window, TDM_SET_PROGRESS_BAR_MARQUEE as u32, 1, 0) };
    } else if message == TDN_TIMER as u32
        && context
            .done
            .is_some_and(|flag| flag.load(Ordering::Acquire))
    {
        // SAFETY: FIRST is the dialog's Hide button. This ends the modal call.
        unsafe { SendMessageW(window, TDM_CLICK_BUTTON as u32, FIRST as usize, 0) };
    } else if message == TDN_BUTTON_CLICKED as u32 && param == COPY as usize {
        if let Some(text) = &context.text {
            let code = if copy_text(window, text) {
                windows_sys::core::w!("✓")
            } else {
                windows_sys::core::w!("×")
            };
            // SAFETY: both messages are synchronous. The text is static UTF-16.
            unsafe {
                SendMessageW(
                    window,
                    TDM_SET_ELEMENT_TEXT as u32,
                    TDE_FOOTER as usize,
                    code as isize,
                )
            };
        }
        // S_FALSE keeps the dialog open.
        return 1;
    }
    0
}

#[allow(unsafe_code)]
fn copy_text(window: HWND, text: &[u16]) -> bool {
    // SAFETY: allocate the entire terminated string before taking ownership
    // of the clipboard. A successful SetClipboardData transfers the allocation
    // to Windows. On any failure this function retains and frees it.
    unsafe {
        let handle = GlobalAlloc(GMEM_MOVEABLE, std::mem::size_of_val(text));
        if handle.is_null() {
            return false;
        }
        let target = GlobalLock(handle).cast::<u16>();
        if !target.is_null() {
            std::ptr::copy_nonoverlapping(text.as_ptr(), target, text.len());
            GlobalUnlock(handle);
            if OpenClipboard(window) != 0 {
                let copied = EmptyClipboard() != 0
                    && !SetClipboardData(u32::from(CF_UNICODETEXT), handle).is_null();
                CloseClipboard();
                if copied {
                    return true;
                }
            }
        }
        GlobalFree(handle);
        false
    }
}
