# Inside Little Bay

This [illustration](../../assets/capabilities.png) shows six ways to edit the [Little Bay poster](../readme-hero).
The 1200 × 606 canvas has six groups. Each group contains its example and caption.

| Group | Try this edit |
| --- | --- |
| `Text` | Change `Place` and keep the handwritten line above it. |
| `Paths` | Change the fill of `Jib` on the sailboat. |
| `Gradients` | Change one colour stop in `Sun`. |
| `Groups` | Move `Bouquet` to move all the flowers together. |
| `Clipping` | Move `Lighthouse` inside `Porthole`. The circular clip stays in place. |
| `Shadows` | Reduce the blur of the shadow on `Postcard`. |

The labels use Montserrat and Inter. The handwritten line uses Caveat.
The [example fonts](../fonts) include all three families.

## Export the illustration

Run this command from the repository root with Assemblash 1.17.11.

```sh
assemblash export ./examples/readme-capabilities capabilities.png --scale 2 --font-dir ./examples/fonts
```

The PNG measures 2400 × 1212 pixels.
The PNG metadata includes the renderer version. A different version changes the file digest.
The project includes its edit history. The export leaves the project unchanged.
