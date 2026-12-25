# A day at Little Bay

This project contains the [poster](../../assets/hero.png) from the [main README](../../README.md).
The 1200 × 560 canvas has eight top-level groups. All artwork uses text and shapes.

## Try an edit

1. Make a copy of this folder in the `projects/` folder of your [workspace](../../README.md#find-your-workspace).
2. In Assemblash, import Montserrat ExtraBold and Caveat Bold from [the example fonts](../fonts).
3. Open **A day at Little Bay** on **Home**.
4. Hide `Selection illustration` to remove the blue outline, handles and pointer.
5. Move the `Sailboat` group to change its position.
6. In `Poster title`, change the text in `Place`.

The `Sun` layer is in `Sky and distant hills`.
The reflections are in `Water and reflections`.
You can change their colours separately.

See [the CLI example](../../README.md#try-the-poster-from-the-command-line) to hide the outline and undo the change.

## Export the illustration

Run this command from the repository root with Assemblash 1.17.10.

```sh
assemblash export ./examples/readme-hero hero.png --scale 2 --font-dir ./examples/fonts
```

The PNG measures 2400 × 1120 pixels.
The PNG metadata includes the renderer version. A different version changes the file digest.
The project includes its edit history. The export leaves the project unchanged.
