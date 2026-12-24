# Custom Webfonts Directory

If you have purchased or downloaded the commercial "Boston Angel" font family files:
Place them in this directory (`client/public/fonts/`):
- BostonAngel.woff2
- BostonAngel.woff
- BostonAngel.otf
- BostonAngel.ttf
- BostonAngel-Bold.woff2
- BostonAngel-Bold.woff

The @font-face rules in src/index.css are configured to automatically load:
1. Local system installed fonts ('Boston Angel')
2. Webfont files placed in this /fonts/ directory
3. Playfair Display / Georgia as fallback serif display fonts

