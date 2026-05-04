/**
 * server.js — Static file server for the Spell Checker app
 *
 * WHY no proxy?
 * Reverso's API (orthographe.reverso.net) is behind Cloudflare's bot protection.
 * Server-side (Node.js) requests get a 403 Cloudflare challenge page because
 * they lack browser cookies and a real browser fingerprint.
 *
 * SOLUTION: The browser calls Reverso directly. Browsers pass Cloudflare's
 * checks automatically (they have JS, cookies, correct fingerprint).
 * This server just serves the HTML/JS frontend.
 */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");
const hasPublicDir = fs.existsSync(publicDir);
const staticDir = hasPublicDir ? publicDir : __dirname;
const indexFile = hasPublicDir
  ? path.join(publicDir, "index.html")
  : path.join(__dirname, "index.html");

// Serve the frontend
app.use(express.static(staticDir));

// Catch-all: serve index.html for any unmatched route
app.get("*", (req, res) => {
  res.sendFile(indexFile);
});

app.listen(PORT, () => {
  console.log(`✅ Spell Checker running at http://localhost:${PORT}`);
  console.log(
    `ℹ️  The browser calls Reverso directly (bypasses Cloudflare bot protection)`
  );
});
