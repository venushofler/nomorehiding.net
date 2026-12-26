# Gallery Component

A reusable thumbnail-grid gallery with a hover overlay and an accessible
lightbox (keyboard navigation, focus trap, prev/next). Built on the brand
`.gallery-*` styles; used by `/events/past-events/`.

## Files
- **CSS:** `css/components.css` — the `.gallery-*` grid/overlay block and the
  "PAST EVENTS GALLERY" lightbox block.
- **JS:** `js/gallery.js` — link it before `</body>`:
  `<script src="/js/gallery.js"></script>`
- **Markup template:** `snippets/gallery-component.html`

## Structure
```
section.gallery-section            one per event (carries its own lightbox)
  div.gallery-inner                max-width wrapper
    div.gallery-header             .gallery-eyebrow + .gallery-title
    div.gallery-band               repeat for each sub-group
      div.gallery-band-label       optional sub-heading (omit for a single band)
      div.gallery-grid             3 cols -> 2 (<=768px) -> 1 (<=480px)
        button.gallery-item ...    one per photo
  div.gallery-lightbox             one per section
```

## Each tile (`button.gallery-item`) data attributes
| Attribute | Purpose |
| --- | --- |
| `data-gallery-full` | full-size image URL shown in the lightbox |
| `data-gallery-alt` | alt text for the full image |
| `data-gallery-caption` | caption HTML under the full image (entities OK, e.g. `&#8482;`) |

The `<img>` inside uses the **thumb**; the lightbox uses `data-gallery-full`.

## Image prep
- **Thumb:** max 800px wide, natural aspect ratio — the grid crops to square via
  CSS (`object-fit: cover; object-position: center 22%`), top-anchored so faces
  aren't cut. Store in `images/past-events/<event>/thumbs/`.
- **Full:** longest edge <= 1600px, progressive JPEG, quality ~85.
  Store in `images/past-events/<event>/`.
- Slugs: `<group>-NN` (e.g. `celebration-01`, `gathering-07`).

## Behaviour
- Click/Enter a tile opens the lightbox; Esc closes; arrow keys page prev/next;
  Tab is trapped inside the lightbox; focus returns to the tile on close.
- Prev/next roam within the **section** (one event), not across the whole page.
- Each section needs its own `.gallery-lightbox` block.

## Adding a new gallery
1. Optimize photos into `images/past-events/<event>/` (+ `thumbs/`).
2. Copy the `snippets/gallery-component.html` block, replace `EVENTSLUG`,
   the title, labels, and tiles.
3. Ensure `js/gallery.js` is linked on the page.
