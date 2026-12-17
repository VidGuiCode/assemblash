//! Generate the launcher and setup icon from the repository mark.
//! Run `cargo run -p assemblash-renderer --example windows_icon` at the root.

use resvg::{tiny_skia, usvg};
use std::io::{self, Write};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let source = include_bytes!("../../../assets/assemblash-mark.svg");
    let tree = usvg::Tree::from_data(source, &usvg::Options::default())?;
    let sizes = [16_u32, 20, 24, 32, 40, 48, 64, 128, 256];
    let mut directory = vec![0, 0, 1, 0, sizes.len() as u8, 0];
    let start = (directory.len() + 16 * sizes.len()) as u32;
    let mut data = Vec::new();
    for size in sizes {
        let scale = size as f32 / tree.size().width();
        let mut pixels = tiny_skia::Pixmap::new(size, size)
            .ok_or_else(|| io::Error::other("invalid icon size"))?;
        resvg::render(
            &tree,
            tiny_skia::Transform::from_scale(scale, scale),
            &mut pixels.as_mut(),
        );
        let png = pixels.encode_png()?;
        // A zero dimension in an ICO directory entry means 256 pixels.
        directory.extend([size as u8, size as u8, 0, 0, 1, 0, 32, 0]);
        directory.extend((png.len() as u32).to_le_bytes());
        directory.extend((start + data.len() as u32).to_le_bytes());
        data.extend(png);
    }
    let mut file = std::fs::File::create("packaging/windows/assemblash.ico")?;
    file.write_all(&directory)?;
    file.write_all(&data)?;
    Ok(())
}
