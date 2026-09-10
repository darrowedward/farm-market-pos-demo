# MarketTill

Farm market POS sample — web demo + Electron desktop app.

## Try the demo (web)

- Pitch: open `index.html`
- Register: open `till.html`
- Manager password for Catalog / History: `WFMW`
- Demo catalog: `catalog-data.js` seeds ~26 vendors and ~160 items shared by `till.html`, `app/index.html`, and `MarketTill-Sample-Register.html`

## Desktop app

```bash
npm install
npm start
npm run dist   # builds portable EXE in dist/
```

## Notes

This is a management preview. Till data stays in the browser (or local app storage). Not connected to live Excel or a receipt printer yet.
