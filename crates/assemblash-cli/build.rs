//! Embed the existing mark and a common-controls v6 manifest in the Windows
//! launcher only. Keep the console and non-Windows build paths unchanged.

use std::{env, fs, io, path::PathBuf, process::Command};

fn resource_compiler() -> PathBuf {
    if let Some(rc) = env::var_os("RC") {
        return rc.into();
    }
    let sdk = env::var_os("WindowsSdkDir").map(PathBuf::from).or_else(|| {
        env::var_os("ProgramFiles(x86)")
            .map(|root| PathBuf::from(root).join("Windows Kits").join("10"))
    });
    if let Some(bin) = sdk.map(|dir| dir.join("bin")) {
        if let Ok(versions) = fs::read_dir(bin) {
            let mut versions: Vec<_> = versions.flatten().map(|v| v.path()).collect();
            versions.sort();
            for version in versions.iter().rev() {
                for host in ["x64", "arm64", "x86"] {
                    let tool = version.join(host).join("rc.exe");
                    if tool.is_file() {
                        return tool;
                    }
                }
            }
        }
    }
    "rc.exe".into()
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    println!("cargo:rerun-if-changed=build.rs");
    if env::var_os("CARGO_FEATURE_STUDIO_LAUNCHER").is_none()
        || env::var_os("CARGO_CFG_WINDOWS").is_none()
    {
        return Ok(());
    }
    println!("cargo:rerun-if-env-changed=RC");
    println!("cargo:rerun-if-env-changed=WindowsSdkDir");
    let resources = PathBuf::from("../../packaging/windows");
    for name in ["studio.rc", "assemblash.ico", "studio.manifest"] {
        println!("cargo:rerun-if-changed={}", resources.join(name).display());
    }
    let out = PathBuf::from(env::var("OUT_DIR")?);
    let version = env::var("CARGO_PKG_VERSION")?;
    let source = out.join("studio.rc");
    let msvc = env::var("CARGO_CFG_TARGET_ENV")? == "msvc";
    let res = out.join(if msvc { "studio.res" } else { "studio.o" });
    fs::write(
        &source,
        format!(
            "#define APP_VERSION_NUMBER {},0\n#define APP_VERSION \"{version}\"\n{}",
            version.replace('.', ","),
            fs::read_to_string(resources.join("studio.rc"))?
        ),
    )?;
    let mut compiler = if msvc {
        let mut command = Command::new(resource_compiler());
        command.args(["/nologo", "/fo"]).arg(&res).arg(source);
        println!("cargo:rustc-link-arg-bin=assemblash-studio=/MANIFEST:NO");
        command
    } else {
        let mut command = Command::new(env::var_os("RC").unwrap_or_else(|| "windres".into()));
        command
            .args(["-O", "coff", "-i"])
            .arg(source)
            .arg("-o")
            .arg(&res);
        command
    };
    let result = compiler.current_dir(resources).status()?;
    if !result.success() {
        return Err(io::Error::other("could not compile Windows launcher resources").into());
    }
    println!(
        "cargo:rustc-link-arg-bin=assemblash-studio={}",
        res.display()
    );
    Ok(())
}
