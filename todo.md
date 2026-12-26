# All-in-One WP Preloader: release plan

## 1.0.1: finish the release

- [ ] Browser test on a real site (Laragon was down during development): settings page, live preview, all 7 loaders on the front end, migration from 1.0.0.
- [ ] Check the Loader 3 hide fix in `assets/css/style.css` (panels now slide back one after another) and commit it.
- [ ] Commit or ignore `.wordpress-org/promo/` (the promo video project).
- [ ] `npm run plugin-zip`, install the zip on a clean site, activate, and check for errors.
- [x] Release to WordPress.org: SVN `trunk`, tag `1.0.1`, upload `.wordpress-org/` banners, icons and screenshots to SVN `assets/`.
- [x] Publish the promo video on YouTube, then add its URL to the Description in `readme.txt`.

## 1.0.2: reliability fixes

The preloader covers the whole page, so anything that stops it from hiding makes the site unusable. These come first.

- [x] **Getting Started page** (`All-in-One WP Preloader → Getting Started`, `includes/Admin/GettingStarted.php`, `src/getting-started/`). Full-width hero, sticky tabs (Get Started / Tutorials / FAQ / What's New), a live setup summary, the 7 designs, 6 step-by-step tutorials, help links and a review banner. Its links open the settings page at a section (`#general`, `#design`, `#appearance`, `#advanced`, `#preview`), which `App.js` scrolls to and highlights. A one-time welcome notice appears after the first activation (`ai1wp_show_welcome`; removed on uninstall). The "Settings" and "Getting Started" links are on the Plugins screen.
  - [x] Add a changelog entry to `readme.txt` when releasing. Keep `getReleases()` in `src/getting-started/data.js` in step with the changelog, and the tutorial labels in step with the settings page.

- [x] (1.0.3) **Maximum wait time.** Hide the preloader after a few seconds even if `window.load` never fires (a slow ad, font or image request can block it for a long time). Default about 5 seconds.
- [x] (1.0.3) **No-JavaScript fallback.** Add `<noscript>` CSS that hides the preloader, so visitors with JavaScript off (and some crawlers) can see the page.
- [ ] **Themes without `wp_body_open`.** Older themes never call it, so the preloader doesn't show. Fall back to printing it in `wp_footer`.
- [x] (1.0.3) **Loader 3 "Preloader Close" label.** It looks like a button but does nothing. Make it close the preloader, or remove it.
- [x] (1.0.3) **Loader 3 custom color.** The background color is applied to the logo layer, not the three panels, so the panels stay white. Apply it to the panels.
- [x] (1.0.3) **Reduced motion.** Respect `prefers-reduced-motion`: replace slides and spins with a short fade.
- [x] (1.0.3) **Accessibility.** Add `role="status"` and a screen-reader "Loading" label to the preloader, and `aria-hidden` once it's hidden.

## Growth: getting found on WordPress.org

Checked on 2026-12-26: 46th of 307 for "preloader", not in the first 100 for "loading screen", "page loader" or "loader". 10+ installs, 0 reviews.

- [x] (1.0.3) Rename to "All-in-One WP Preloader – Loading Screen & Page Loader" (plugin header and `readme.txt`; the URL stays the same) and use those phrases in the short description.
- [ ] Ask real users for honest reviews. Never trade or buy them.
- [ ] Public live demo page with every design, linked from the readme.
- [ ] Retake the WordPress.org screenshots: new default image and Loader 1 ring.
- [ ] Check the same searches again 2 to 3 weeks after the rename.
- [ ] Measure PageSpeed with the plugin off, on 1.0.2 and on 1.0.3 before publishing numbers.

## 1.1.0: new features

### Display rules
- [ ] Show on: the whole site, the homepage only, or selected pages.
- [ ] Exclude pages or post types.
- [ ] Hide for logged-in users or administrators.
- [ ] Show only on the first visit per session (a Pro feature in Preloader and LoftLoader).
- [ ] WooCommerce pages: shop, product, cart, checkout.
- [ ] Mobile only or desktop only.

### Design
- [x] (1.0.3) Accent color setting (Loaders 4 to 7 use a fixed `#3858e9` for dots, bars and rings).
- [x] (1.0.3) Logo size setting.
- [x] (1.0.3) Loading text setting.
- [ ] Hide animation speed setting.
- [ ] Minimum display time, so very fast pages don't flash the preloader.
- [x] (1.0.3) Show the new settings in the live preview.
- [ ] Progress percentage (Safelayout and Waito have it free).
- [ ] More designs: aim for 15 to 20 good ones.

### Performance
- [x] (1.0.3) Rewrite `assets/js/main.js` without jQuery, so the plugin doesn't load jQuery on themes that don't use it.
- [x] (1.0.3) Print the loader's small CSS inline instead of loading the full `style.css` with all 7 designs.

### Translation
- [ ] Translate on translate.wordpress.org, starting with Bangla and Spanish.
- [ ] Generate `languages/all-in-one-wp-preloader.pot` (`wp i18n make-pot`) and the JSON files for the React settings page.

## Later ideas

- [ ] More designs, voted on by users (ask in the support forum).
- [ ] Import and export settings.
- [ ] Gutenberg block or shortcode to preview a loader on any page.
- [ ] Multisite: network-wide default settings.
- [ ] Automated tests: PHPUnit for `Options::sanitize()` and the update runner, Playwright for the settings page.
- [ ] GitHub Actions: PHPCS, JS lint and a build check on every push.

## Release checklist (every version)

1. Update the version in `all-in-one-wp-preloader.php`, `package.json` and the `readme.txt` stable tag.
2. Add a changelog entry and an upgrade notice in `readme.txt`.
3. Add `includes/Update/Update-x.y.z.php` if stored data changes.
4. `composer lint`, `npm run lint:js`, `npm run lint:css`.
5. `npm run plugin-zip`, test the zip on a clean site and on an upgrade from the previous version.
6. Commit, tag, and release to WordPress.org SVN.
