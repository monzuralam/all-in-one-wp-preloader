=== All-in-One WP Preloader – Loading Screen & Page Loader ===
Contributors: monzuralam
Tags: preloader, loader, loading screen, page loader, animation
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 5.6
Stable tag: 1.0.3
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add a preloader to your site: a loading screen with your logo, 7 animated page loader designs, your own colors and a live preview.

== Description ==

All-in-One WP Preloader adds a page loader to your WordPress site. It shows a branded loading screen while your page loads, then hides it with a smooth animation once everything is ready. No code needed: pick a design, add your logo, choose a color and you are done.

The settings page has a **live preview**, so you can see exactly what your visitors will see, and replay the hide animation, before saving anything.

= Video Overview =

https://youtu.be/GKhpnuLhDLE

= 7 preloader designs =

* **Loader 1:** Logo inside a spinning ring.
* **Loader 2:** Centered image that slides away.
* **Loader 3:** Image with a three-panel reveal.
* **Loader 4:** Logo with bouncing dots, fades out.
* **Loader 5:** Logo with a progress bar, slides up.
* **Loader 6:** Logo with an orbiting dot, curtains open.
* **Loader 7:** Logo with ripples, circle reveal.

= Features =

* Enable or disable the preloader with one switch.
* Use your own logo or image from the Media Library, or the built-in default.
* Set any background color and loader color.
* Change the logo size and add your own loading text.
* Live preview on the settings page, with a replay button for the hide animation.
* Getting Started page with step-by-step tutorials, a setup summary and answers to common questions.
* Modern settings page built with the WordPress components you already know.
* Maximum wait time, so a slow image, font or ad never keeps visitors waiting behind the preloader.
* Accessible: a "Loading" message for screen readers, and support for the reduced motion setting.
* Pure CSS animations, responsive on every screen size.
* Works with classic and block themes.
* Optional: delete all plugin data when the plugin is uninstalled.
* Translation ready.

= Lightweight by design =

* No extra CSS or JavaScript files: only the code for the chosen design is printed in the page, and only when the preloader is enabled.
* No jQuery needed.
* The page stays visible to visitors who have JavaScript turned off.
* No external requests, no tracking, no extra database tables.
* All settings are stored in a single option.

== Installation ==

= From your WordPress dashboard =

1. Go to **Plugins > Add New Plugin** and search for "All-in-One WP Preloader".
2. Click **Install Now**, then **Activate**.
3. Go to **All-in-One WP Preloader** in the admin menu, turn on **Enable Preloader**, pick a design and click **Save Changes**.

= Manual upload =

1. Download the plugin zip file.
2. Go to **Plugins > Add New Plugin > Upload Plugin** and choose the zip file.
3. Click **Install Now**, then **Activate**.
4. Configure it from the **All-in-One WP Preloader** admin menu.

== Frequently Asked Questions ==

= Where are the settings? =

In your WordPress admin, open **All-in-One WP Preloader > Settings** in the left menu, or click **Settings** under the plugin on the Plugins screen. New to the plugin? Open **All-in-One WP Preloader > Getting Started** for step-by-step tutorials.

= The preloader does not show on my site. Why? =

First check that **Enable Preloader** is turned on and your changes are saved. The preloader is added through the `wp_body_open` hook, which is supported by block themes and most modern classic themes. If your theme is very old and does not call `wp_body_open()`, the preloader cannot be shown. Ask your theme author to add it, or switch to an up-to-date theme.

= When does the preloader hide? =

As soon as the browser has finished loading the page, including images, the preloader plays its hide animation and the page becomes visible. If something on the page is slow to load, the preloader hides after the **Maximum wait time** (5 seconds by default), which you can change under **Advanced**.

= Can I use my own logo? =

Yes. Choose any image from the Media Library under **Preloader Image**. If no image is selected, the default image is used.

= Can I preview the preloader before turning it on? =

Yes. The live preview on the settings page updates as you change the design, image or color, even while the preloader is disabled. Click **Play Animation** to replay the hide animation.

= Will it slow down my website? =

The plugin adds no CSS or JavaScript files to your pages. Only the CSS for the design you chose and a tiny script are printed in the page itself, and only when the preloader is enabled. It does not need jQuery and makes no external requests. Like any preloader, it covers the page while it loads, so a shorter **Maximum wait time** lets visitors on slow pages see your content sooner.

= I am updating from version 1.0.0. Will I lose my settings? =

No. Your existing settings are moved to the new format automatically the first time the updated plugin runs. Version 1.0.1 and later require WordPress 6.6 or newer.

= What happens to my settings if I delete the plugin? =

By default your settings are kept, so you can reinstall the plugin later without setting it up again. To remove all plugin data when the plugin is deleted, turn on **Delete data on uninstall** under **Advanced** in the plugin settings before deleting it. Deactivating the plugin always keeps your settings.

= Where can I get help? =

Please open a topic in the plugin's support forum on WordPress.org.

== Screenshots ==

1. Loader 1, Spinning Ring: your logo inside a spinning ring, slides away to the top right.
2. Loader 2, Slide Away: your logo on a clean background, slides away to the right.
3. Loader 3, Three-Panel Reveal: three panels pull back to reveal the page.
4. Loader 4, Bouncing Dots: your logo with bouncing dots, fades out smoothly.
5. Loader 5, Progress Bar: your logo with a progress bar, slides up out of view.
6. Loader 6, Split Curtain: your logo with an orbiting dot, curtains open from the center.
7. Loader 7, Circle Reveal: your logo with soft ripples, shrinks into a closing circle.

== Changelog ==

= 1.0.3 =
* New: Loader Color setting for the ring, dots, bar and ripples.
* New: Logo Size setting, from 40 to 240 pixels.
* New: Loading Text setting, to show your own message under the logo.
* New: Maximum wait time setting (5 seconds by default). The preloader now hides after this time even if part of the page is still loading.
* New: Visitors with JavaScript turned off see the page instead of the preloader.
* Improvement: The preloader no longer needs jQuery.
* Improvement: Only the CSS for the chosen design is printed in the page, so the plugin no longer adds CSS or JavaScript files.
* Improvement: The preloader hides with CSS alone if its script is blocked or delayed.
* Improvement: Accessibility: screen readers announce "Loading" and ignore the preloader once it hides.
* Improvement: Accessibility: visitors who prefer reduced motion get a still preloader with a short fade.
* Improvement: Accessibility: choose a design with the arrow keys on the settings page.
* Improvement: New default image: a sharp, unbranded logo that works on any background color.
* Fix: The Loader 3 close label is now a real button that closes the preloader.
* Fix: Loader 3 now uses your background color on its three panels.
* Fix: The Loader 1 ring is now visible on light backgrounds.

= 1.0.2 =
* New: Getting Started page with a setup summary, step-by-step tutorials, FAQ and changelog.
* New: One-time welcome notice after the plugin is first activated.
* New: "Settings" and "Getting Started" links on the Plugins screen.
* Fix: Loader 3 panels now slide back one after another when the preloader hides, and no longer block the page afterwards.

= 1.0.1 =
* New: Settings page rebuilt with React and WordPress components.
* New: Live preview with a replay button for the hide animation.
* New: 4 preloader designs: Bouncing Dots, Progress Bar, Split Curtain and Circle Reveal.
* New: "Delete data on uninstall" option (off by default) to remove all plugin data when the plugin is deleted.
* Improvement: Removed the Carbon Fields library, making the plugin much smaller.
* Improvement: Preloader CSS and JavaScript load only when the preloader is enabled.
* Improvement: Settings are stored in a single option. Existing settings are migrated automatically.
* Improvement: New plugin structure following the WordPress Coding Standards.
* Fix: Compatibility with jQuery 3.
* Requirement: WordPress 6.6 or newer.

= 1.0.0 =
* Initial release.

== Upgrade Notice ==

= 1.0.3 =
New loader color, logo size and loading text settings. Lighter and safer: no jQuery, no extra CSS or JavaScript files, and a maximum wait time (5 seconds by default). Clear your page cache after updating.

= 1.0.2 =
Fixes the Loader 3 hide animation and adds a Getting Started page with step-by-step tutorials.

= 1.0.1 =
New settings page with live preview and 4 new designs. Requires WordPress 6.6 or newer. Your existing settings are migrated automatically.
