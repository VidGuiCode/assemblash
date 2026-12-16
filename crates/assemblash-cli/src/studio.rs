//! Windows graphical entry point. The console binary owns the workspace and
//! editor lifetime. Only this process activates the browser on graphical launch.

#![cfg_attr(windows, windows_subsystem = "windows")]

#[cfg(windows)]
mod launcher;

#[cfg(windows)]
fn main() -> std::process::ExitCode {
    launcher::run()
}

#[cfg(not(windows))]
fn main() -> std::process::ExitCode {
    eprintln!("The graphical launcher requires Windows.");
    std::process::ExitCode::FAILURE
}
