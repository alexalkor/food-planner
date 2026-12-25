<?php
// Copy to config.php on the server and fill in the key. config.php is git-ignored.
// Best place: a folder ABOVE the web root, named food-private, next to the site
// folder (so the file is /<domain folder>/food-private/config.php). The web
// server never serves that folder. api/config.php still works as a fallback.
// Server-side only — never exposed to the browser.
define('GEMINI_API_KEY', 'YOUR_GEMINI_API_KEY');
define('GEMINI_MODEL', 'gemini-model-name');

// Only requests whose Origin/Referer match this are served.
define('ALLOWED_ORIGIN', 'https://food.alkor.dev');

// Optional: most Gemini requests the whole site may make in 24 hours (default 300).
// define('GEMINI_DAILY_CAP', 300);
