<?php
/**
 * Passthrough template: stream the client-rendered build verbatim.
 * This theme has no other templates, so every request (front page,
 * pages, 404s, everything) resolves here per the WP template hierarchy.
 *
 * index.html boots a small React runtime (support.js) that compiles the
 * <x-dc> template and dynamically imports content/*.js. Those live at
 * wp-content/themes/happy-sisyphus/{support.js,content/*.js} and are
 * served directly by Apache as real files (WP's rewrite rules only
 * route requests that don't correspond to an existing file), so no
 * routing for them is needed here.
 */
header('Content-Type: text/html; charset=utf-8');
readfile(__DIR__ . '/index.html');
exit;
