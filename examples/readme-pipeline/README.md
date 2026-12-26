# From edit to export

This [diagram](../../assets/pipeline.png) shows how the four interfaces use the same [operation layer](../../docs/automation.md#one-operation-layer).
The canvas measures 1200 × 309 pixels.

- `Interfaces` contains the labels, icons and connecting lines.
- `Validation` contains the shield and check mark.
- `Document` contains the stack of layers and a small view of Little Bay.
- `Export` shows three example formats. Assemblash also exports JPEG and WebP.

The two `Flow` groups contain the arrows between steps.
Each label uses Montserrat from [the example fonts](../fonts).

## Export the illustration

Run this command from the repository root with Assemblash 1.17.11.

```sh
assemblash export ./examples/readme-pipeline pipeline.png --scale 2 --font-dir ./examples/fonts
```

The PNG measures 2400 × 618 pixels.
The PNG metadata includes the renderer version. A different version changes the file digest.
The project includes its edit history. The export leaves the project unchanged.
