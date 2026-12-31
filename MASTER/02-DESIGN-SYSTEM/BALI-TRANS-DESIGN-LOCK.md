# Bali Trans — Locked Homepage Design System

Status: LOCKED  
Reference: the approved Bali Trans homepage on the `main` branch  
Scope: all current and future pages in this repository

## 1. Non-negotiable rule

The approved homepage is the visual source of truth. New pages may change their own middle content, but must not redesign, approximate, replace, or override the shared site identity.

The homepage itself is protected. A task involving another page must never modify the homepage's header, logo, icons, hero, search/filter, footer, or their dimensions and responsive behavior as a side effect.

## 2. Four locked shared components

### A. Header / navbar
Reuse the exact approved homepage header, including:
- Bali Trans logo/mark and wordmark
- Desktop navigation layout, labels, spacing, and typography
- Mobile hamburger behavior and menu
- Flag + currency selector (IDR / USD), including its menu and behavior
- All icons, sizing, alignment, responsive breakpoints, colors, and interactions

Do not substitute the generic standalone-page header or invent a second header design for new pages.

### B. Hero
Reuse the approved homepage hero as the visual reference:
- Overall structure, height/min-height, image treatment, overlay, alignment, and spacing
- Heading and supporting-copy typography scale
- Desktop and mobile responsive behavior

The content within a page's hero may be adapted only when the page's purpose requires different wording or data. Its visual system must remain consistent unless the owner explicitly approves a redesign.

### C. Search / filter
Reuse the approved homepage search/filter treatment:
- Position relative to the hero
- Field arrangement, controls, icons, borders, radius, shadows, and button treatment
- Desktop/mobile layout and responsive behavior

Only the field labels, options, and page-specific search behavior may change when required by that page. Do not move the search/filter into the navbar.

### D. Footer
Reuse the exact approved homepage footer, including:
- Brand block and logo treatment
- Navigation/help columns
- Social icons and contact/news area
- Colors, typography, spacing, grid, and mobile layout

Do not create a page-specific footer or alter the shared footer to solve a middle-content issue.

## 3. Canonical source files

These files are the current implementation sources and must be inspected before any shared-shell change:

| Component | Canonical source |
|---|---|
| Header markup and interactions | `assets/js/global-shell.js` |
| Header and footer styles | `assets/css/global-shell.css` |
| Footer markup | `assets/js/global-shell.js` |
| Homepage hero markup | `assets/js/views/home.js` |
| Hero geometry and shared container rules | `assets/css/global-shell.css` |
| Homepage entry point / script loading | `index.html` |

The homepage-specific hero CSS is scoped under `.bt-home`. Preserve that scope; do not broaden selectors in a way that leaks into other pages.

## 4. Page construction rule

Every new page follows this composition:

`[LOCKED HEADER] + [PAGE-SPECIFIC MIDDLE CONTENT] + [LOCKED FOOTER]`

Where a page requires a hero/search/filter, it must reuse the homepage's visual language and component treatment. Page-specific content belongs in isolated page modules and stylesheets. It must not be implemented by changing the homepage.

## 5. Change isolation and regression rules

Before editing:
1. Identify the exact page/module being changed.
2. Identify whether the change touches a locked component.
3. Keep page-specific CSS under that page's root class or page stylesheet.
4. Do not edit `index.html`, `assets/js/views/home.js`, `assets/js/global-shell.js`, or `assets/css/global-shell.css` for an unrelated page task.

A locked component may be changed only when the owner explicitly asks to change the shared design itself. Such a change must be deliberate and reviewed against the homepage on desktop and mobile.

After editing another page, verify:
- The homepage still renders with the same header, logo, hero/filter, and footer.
- The changed page uses the approved shared header and footer.
- No page-specific styles leak into the homepage or another page.
- Desktop and mobile layouts both remain intact.

## 6. Important implementation note

The current homepage header has a dedicated homepage variant inside `global-shell.js`, while standalone pages may currently receive a different generic header variant. The current homepage hero/filter are embedded in `home.js`. Treat the homepage versions as canonical. Any future work to make these components directly reusable across standalone pages must preserve their exact rendered appearance and must not change the homepage as part of that extraction.

This document locks the design contract; it does not authorize a visual redesign or a speculative refactor of the approved homepage.


## Homepage hero — detail hashtag dan search bar (31 Desember 2026)
- Topik berupa text link mixed case: `#MuslimTourBali`, `#FamilyTrip`, `#TourPackages`, `#Itinerary`.
- Gunakan Inter dengan bobot normal-medium (500), tanpa uppercase transform atau tracking lebar.
- Tanda `#` memakai aksen sea-blue; teks memakai warna terang lembut yang terbaca pada overlay hero.
- Hover/focus menggunakan perubahan warna tanpa underline atau gaya tombol.
- Radius luar search bar: 10px pada desktop dan mobile.
- Jarak yang dipertahankan: deskripsi ke search 40px; search ke hashtag 15px; hero ke kartu kategori 15px.

- Pertahankan teks hashtag sebagai label branded lintas bahasa (`data-no-translate`); jangan diterjemahkan menjadi frasa yang mengandung spasi.


## Revisi sumber kebenaran komponen global — 31 Desember 2026

Master shell kini ditetapkan pada `MASTER-SHELL-CONTRACT.md`. Homepage tetap menjadi acuan visual; hero tidak lagi diperlakukan sebagai implementasi khusus homepage. Geometri hero, container, navbar, dan footer wajib dipanggil dari `assets/css/global-shell.css`; markup/perilaku navbar/footer tetap di `assets/js/global-shell.js`. Konten hero dan search homepage tetap dirakit oleh `home.js`, tetapi halaman lain tidak boleh menyalin CSS/JS tersebut.
