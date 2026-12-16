//! The Windows shell boundary. No document, request or tool arguments enter
//! the native API. Browser activation accepts only a numeric loopback address.

#![cfg(windows)]

mod dialog;

pub use dialog::{choose, starting};
use std::net::SocketAddr;
use std::ptr::{null, null_mut};
use windows_sys::Win32::{
    System::{
        Com::{CoInitializeEx, CoUninitialize, COINIT_APARTMENTTHREADED},
        Console::GetConsoleWindow,
    },
    UI::{Shell::ShellExecuteW, WindowsAndMessaging::SW_SHOWNORMAL},
};

fn wide(value: &str) -> Vec<u16> {
    value.encode_utf16().chain([0]).collect()
}

/// Match the three interface languages. Ignore the region bits in LANGID.
#[allow(unsafe_code)]
pub fn language() -> &'static str {
    // SAFETY: no parameters or retained handles.
    match unsafe { windows_sys::Win32::Globalization::GetUserDefaultUILanguage() } & 0x3ff {
        7 => "de",
        12 => "fr",
        _ => "en",
    }
}

/// Use the registered handler for HTTP. No command interpreter is involved.
#[allow(unsafe_code)]
pub fn open_browser(address: SocketAddr) -> bool {
    if !address.ip().is_loopback() || address.port() == 0 {
        return false;
    }
    let url = wide(&format!("http://{address}"));
    // SAFETY: this initializes the current thread. Balance only successful calls.
    let initialized = unsafe { CoInitializeEx(null(), COINIT_APARTMENTTHREADED as u32) } >= 0;
    // SAFETY: both UTF-16 strings remain terminated and alive through this
    // synchronous call. There are no arguments, parent window or directory.
    let result = unsafe {
        ShellExecuteW(
            null_mut(),
            windows_sys::core::w!("open"),
            url.as_ptr(),
            null(),
            null(),
            SW_SHOWNORMAL,
        )
    };
    if initialized {
        // SAFETY: paired with the successful call above on this thread.
        unsafe { CoUninitialize() };
    }
    result as isize > 32
}

/// Check the actual process, including when a parent redirects its streams.
#[allow(unsafe_code)]
pub fn has_console() -> bool {
    // SAFETY: takes no pointers. This function never owns the returned window.
    !unsafe { GetConsoleWindow() }.is_null()
}

/// A long-running editor must not keep its parent's redirected pipes open.
/// Setting Stdio::null selects a different stream but the old handle can
/// still be inheritable. Keep it open only in the current process.
#[allow(unsafe_code)]
pub fn keep_standard_handles_local() {
    use windows_sys::Win32::{
        Foundation::{SetHandleInformation, HANDLE_FLAG_INHERIT, INVALID_HANDLE_VALUE},
        System::Console::{GetStdHandle, STD_ERROR_HANDLE, STD_INPUT_HANDLE, STD_OUTPUT_HANDLE},
    };
    for kind in [STD_INPUT_HANDLE, STD_OUTPUT_HANDLE, STD_ERROR_HANDLE] {
        // SAFETY: these are borrowed process handles. We change only the
        // inheritance flag and never close or replace any standard stream.
        unsafe {
            let handle = GetStdHandle(kind);
            if !handle.is_null() && handle != INVALID_HANDLE_VALUE {
                SetHandleInformation(handle, HANDLE_FLAG_INHERIT, 0);
            }
        }
    }
}
