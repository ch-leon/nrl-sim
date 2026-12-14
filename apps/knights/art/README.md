# Brackenford art

Only final, approved PNG files belong in this directory. The Vite catalog in `view/art.ts` includes files from here in both builds. Work proofs, source art and manifests stay under the ignored `work/` directory.

The yard and arena backgrounds use the keys `yard` and `lists`. The house portraits are `torra`, `cael`, `pip`, `iri` and `star-ride`. Mounted sheets are `torra-bramble`, `torra-pudding`, `cael-bramble`, `cael-pudding` and `iri-mist`. Sheets have four 144 × 128 cells in row-major order on a 288 × 256 canvas. Each rider faces right. The renderer reflects the sheet for the other direction. The intended loop is extension, landing, gathering and push-off at eight frames per second.

The empty catalog is a functional playtest using the regular house names and score markers. It contains no character or arena art. Check separation in this state with `node scripts/verify-knights-build.mjs --before-art` after `npm run prebuild`. The normal art-inclusive verifier requires an imported, hashed PNG and checks offline image parity.
