# Build and test the Windows packages

Use the native Windows runner for each target.
Build `windows-x86_64` on x64. Build `windows-aarch64` on ARM64.
Use the Rust version in `rust-toolchain.toml`, the Windows SDK and Python 3.13.
The engine includes the files in `ui/dist`.

## Build a test package

1. Open PowerShell in the repository root.
2. Build the engine and the Studio launcher.

   ```powershell
   cargo build --locked --release -p assemblash-cli --features studio-launcher
   ```

3. Select the target for this computer.

   ```powershell
   $target = "windows-x86_64"
   ```

   On ARM64, set `$target` to `"windows-aarch64"`.

4. Build and test the packages.

   ```powershell
   python -B scripts/windows_distribution.py --version 1.17.10 --target $target --output "target/packages/$target" --setup --fetch-nsis
   ```

The script downloads [NSIS 3.13](https://nsis.sourceforge.io/) and checks its SHA-256 digest.
For an offline build, replace `--fetch-nsis` with `--nsis "C:/tools/nsis-3.13/Bin/makensis.exe"`.
Use the path to your copy of the compiler.
If you set `CARGO_TARGET_DIR`, add `--bin-dir "$env:CARGO_TARGET_DIR/release"`.
Omit `--setup` and `--fetch-nsis` to build only the portable ZIP and the update files.
For the same version and target, this removes the previous installer only if its checksum matches the previous manifest.
Use a separate output directory to keep both builds.

The script writes `SHA256SUMS` last.
If Windows locks an output file, the script tries to restore the previous build.
If recovery fails, the error shows the backup directory.
Close the program that holds the file. Restore the remaining files from that directory.
Check the file hashes before you use the build.

## Check the files

The file prefix is `assemblash-v1.17.10-` followed by the target name.

| Suffix | Function |
| --- | --- |
| `-setup.exe` | Installs Assemblash for the current Windows user. |
| `.zip` | Contains the portable application, assets, documentation and licenses. |
| `.exe` | Updates the command-line program and the editor engine. |
| `-studio.exe` | Updates the graphical launcher. |

`SHA256SUMS` contains the digest of each file.
The two update files must match the files in the portable ZIP.
The ZIP contains `.assemblash-portable`. Setup installs `.assemblash-setup`.
Keep the applicable file beside the two programs.
The launcher starts only the matching engine in its own directory.

The build checks both program versions, processor types and Windows subsystems.
It tests a separate installer in a temporary profile.
This installer redirects shortcuts, registration and the user PATH to test files.
It tests cancellation, repair, rollback, removal and a second installation.
The build also starts the extracted application and checks the CLI and MCP.
Do not distribute `setup-test.exe`.

## Check a release candidate

The build produces **unsigned test files**.
Review the publisher identity and the signing procedure before publication.
Check the final signatures and digests after signing.
Do not tell users to bypass a Windows security warning.

Use a separate Windows account for the following checks on each processor type.

1. Disconnect the computer from the network.
2. Install the application with the default settings.
3. Check that the Start menu opens Studio in the default browser.
4. Open Assemblash again. Check that the same workspace and local address open.
5. Check that no console window opens during each step.
6. Make a project. Copy the MCP configuration from Studio.
7. Check that the command path ends in `assemblash.exe` in the installation directory.
8. Select **Stop Assemblash**.
9. Run Setup again. Check the repair option and the optional desktop shortcut.
10. Remove Assemblash from Installed apps.
11. Install it again. Check the project and the workspace settings.

Test the portable ZIP in a separate writable directory.
Extract all files before you open `assemblash-studio.exe`.
Check that Windows registration and the user PATH stay the same.

For a restart test, use two builds with different versions.
Use the same processor type for both builds.
The test creates a temporary workspace and a local release feed.
Set `$old` and `$new` to the two build directories before you run the command.
The browser test requires Node.js and a Chromium browser.

```powershell
python -B scripts/studio_update_smoke.py --binary "$old/assemblash.exe" --launcher "$old/assemblash-studio.exe" --next-binary "$new/assemblash.exe" --next-launcher "$new/assemblash-studio.exe" --browser
```

The default test uses the portable installation marker.
Add `--owner setup` to test the Setup installation marker.
For rollback tests only, omit `--next-binary` and `--next-launcher`.
See [the release procedure](../../CONTRIBUTING.md#how-a-version-is-released) for the other checks.
