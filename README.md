# Aside Block (Float / Offset)

## What it is
A Gutenberg container block that renders a semantic `<aside>` and supports:
- Inner blocks (container)
- Variant styles
- Optional float left/right
- Adjustable width, min/max width, and outer-side offset
- Core block supports (background/text color, spacing, typography)

## Install (dev)
1) Put this folder in: `wp-content/plugins/wp-aside-block/`
2) From the plugin folder run:
   - `npm install`
   - `npm run build`
3) Activate the plugin in wp-admin.
4) Insert the “Aside” block.

## Notes / TODO
- Custom mobile breakpoint is stored and used for inline styles, but CSS media queries can't directly use custom properties.
  If you want truly configurable breakpoints, we can:
  - generate dynamic CSS via PHP (enqueue a small inline style per block instance), OR
  - provide a few preset breakpoint choices (e.g. 600/768/782/960) and map to classes.