# Source of the 3D mark on the website

`mark.js` draws the hero of the home page with [three.js](https://threejs.org) (MIT). `shape.js` holds the outline of the Zdrop logo. `sh build.sh` bundles both into `site/mark.js`, which is what the website loads.

`site/mark.webp` is a picture of the same scene. Browsers without WebGL show it instead.
