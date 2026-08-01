<?php
/**
 * Passthrough template for Paper / Trail.
 * The browser-rendered build lives in index.html; WordPress only supplies the
 * subsite route and lets Apache serve the runtime and content modules directly.
 */
header('Content-Type: text/html; charset=utf-8');
readfile(__DIR__ . '/index.html');
exit;
