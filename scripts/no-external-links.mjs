#!/usr/bin/env node
/**
 * Prevent public navigation from Bali Trans to third-party websites.
 * External image/font/CDN resources are intentionally not checked here.
 * WhatsApp booking and sharing actions remain allowed.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const INTERNAL_HOSTS = new Set(['baguskristiansianturi.github.io', 'bali-trans-api-production.up.railway.app', 'localhost', '127.0.0.1']);
const APPROVED_ACTION_HOSTS = new Set(['wa.me', 'api.whatsapp.com']);
const EXTENSIONS = new Set(['.html', '.js', '.json']);
const SKIP_DIRS = new Set(['.git', 'node_modules', '.next', 'dist']);

function listFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...listFiles(path.join(dir, entry.name)));
    } else if (EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function hostOf(value) {
  try {
    return new URL(value, 'https://baguskristiansianturi.github.io').hostname.toLowerCase();
  } catch {
    return null;
  }
}

function isAllowed(value) {
  const host = hostOf(value);
  return !host || INTERNAL_HOSTS.has(host) || APPROVED_ACTION_HOSTS.has(host);
}

const violations = [];
let scanned = 0;
for (const file of listFiles(ROOT)) {
  const relative = path.relative(ROOT, file).replaceAll(path.sep, '/');
  const source = fs.readFileSync(file, 'utf8');
  scanned++;

  // Inspect literal anchor destinations in HTML and JavaScript-generated markup.
  const anchorPattern = /<a\b[^>]*>/gi;
  for (const match of source.matchAll(anchorPattern)) {
    const tag = match[0];
    const href = tag.match(/\bhref\s*=\s*(['"])(.*?)\1/i);
    const targetBlank = /\btarget\s*=\s*(['"])_blank\1/i.test(tag);
    if (href) {
      const value = href[2].trim();
      if (/^https?:\/\//i.test(value) && !isAllowed(value)) {
        const line = source.slice(0, match.index).split('\n').length;
        violations.push(relative + ':' + line + ' external anchor ' + value);
      } else if (targetBlank && (/\$\{/.test(value) || /\+\s*[a-zA-Z_$][\w$]*/.test(value) || /\b(?:item|photo|source|data)\./.test(value)) && !/wa\.me|api\.whatsapp\.com/i.test(value)) {
        const line = source.slice(0, match.index).split('\n').length;
        violations.push(relative + ':' + line + ' target=_blank uses an unverified dynamic destination');
      }
    } else if (targetBlank) {
      const line = source.slice(0, match.index).split('\n').length;
      violations.push(relative + ':' + line + ' target=_blank anchor has no literal href to verify');
    }
  }

  // Catch direct navigation and href assignments written in JavaScript.
  const directPatterns = [
    /(?:window\.open|location\.assign|location\.replace)\s*\(\s*(['"\x60])(https?:\/\/[^'"\x60]+)\1/gi,
    /(?:window\.location\.href|location\.href|[a-zA-Z_$][\w$]*\.href)\s*=\s*(['"\x60])(https?:\/\/[^'"\x60]+)\1/gi,
    /\bhref\s*:\s*(['"\x60])(https?:\/\/[^'"\x60]+)\1/gi,
    /\bsourceUrl\s*:\s*(['"\x60])(https?:\/\/[^'"\x60]+)\1/gi
  ];
  for (const pattern of directPatterns) {
    for (const match of source.matchAll(pattern)) {
      if (!isAllowed(match[2])) {
        const line = source.slice(0, match.index).split('\n').length;
        violations.push(relative + ':' + line + ' external navigation/data URL ' + match[2]);
      }
    }
  }
}

if (violations.length) {
  console.error('External website links found in Bali Trans source:');
  for (const item of violations) console.error(' - ' + item);
  process.exit(1);
}
console.log('External-link policy passed: scanned ' + scanned + ' HTML/JS/JSON files. No third-party website navigation found. WhatsApp booking/sharing actions are allowed; external image and font resources are not navigation links.');
