# Palace & Facet — site concepts

Three design directions for the Palace & Facet agency site, plus a chooser page that links to them.
These are concept previews, not the live site.

| Path | Direction |
|---|---|
| `index.html` | Chooser: three doors, with services, pricing and FAQ below |
| `noir/` | Dark and cinematic |
| `paper/` | Warm and editorial |
| `loud/` | Saturated and playful |

`shared/` holds the five concept-brand images used by all three directions.

## Run it

Static files, no build step. Serve the folder and open it:

```
python -m http.server 4187
```

Then visit http://localhost:4187/

## Notes

- Fonts load from Fontshare and Google Fonts, so the pages need a network connection.
- The five concept brands (Margot House, Solenne, Meridian, Cedar Grove, Northline) are fictional studies, not client work.
- Some supplied artwork carries illustrative figures (for example "ROI +340%" or "5.0 stars"). Replace or remove these before using any of this on a live site.
