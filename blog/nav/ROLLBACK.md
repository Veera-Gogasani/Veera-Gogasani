# Blog menu rollback (published 2027-01-01)

Full theme before the change: `theme-backup-2027-01-01.xml` (exact copy of the live theme).

To roll back: Blogger > Theme > Edit HTML > select all > paste the backup file's contents > Save.

What changed (all other theme code untouched):
1. `<nav id="lnav">` replaced with the new menu (class `lnav vgm`).
2. Pinterest `<symbol id="s-pi">` added after `s-gh` in the icon sprite.
3. Pinterest link added after GitHub in the top header and in Stay Connected.
4. CSS between `/* VGM-NAV CSS START */` and `/* VGM-NAV CSS END */` at the end of `<b:skin>`.
5. Script between `<!-- VGM-NAV JS START -->` and `<!-- VGM-NAV JS END -->` before `</body>`.

## Update 2 (2027-01-01, 17:50): faster menu, Portfolio button, no header search on mobile
Live theme just before this update: `theme-live-2027-01-01b.xml` (restore it to undo only this update).
Original theme before any menu change: `theme-backup-2027-01-01.xml`.

## Update 3 (2027-01-01, 18:05): new menu topic mapping, Core Categories section removed, 10 perspectives in 5 collections
Live theme just before this update: `theme-live-2027-01-01c.xml`.

## Update 4 (2027-01-01, 18:15): Explore All Articles filter panel (one-row categories, collapsible topics)
Live theme just before this update: `theme-live-2027-01-01d.xml`. The added CSS/JS sit inside the VGM-NAV CSS and JS blocks (search for `#explorer` / `vx-open`).

## Update 5 (2027-01-01, 18:20): Explore page Refine row (topics + date) and one-line intro
Live theme just before this update: `theme-live-2027-01-01e.xml`. Intro text was changed in the Explore All Articles page (ID 5405234522286553618); old page HTML saved as `explore-page-before-2027-01-01.html`.

## Update 6 (2027-01-01, 18:26): "In this article" two columns on all posts + highlighted Grid/List switch
Live theme just before this update: `theme-live-2027-01-01f.xml`.

## Update 7 – Income tax calculator page (2027-01-01)
Page ID 8211101288998310910 (/p/payroll-income-tax-calculator-india.html).
Added: section tabs (7), new vs old slab staircases, WhatsApp share / copy summary, Income-tax Act PDF card,
rich Tax Table, Tax Slabs (all assessees), Advance Tax calculator (Sec 424/425), Deductions and ITR Due Dates cards,
FAQs collapsed on the Calculator tab.
Backup of the page before the change: blog/itc/calc-page-before-2027-01-01.html
Rollback: open the page editor in HTML view, replace all content with the backup file, click Update.

## Update 8 – Calculator input checks (2027-01-01)
Added green / amber / red input checks with notes and a summary bar (itx.js checks(), itx.css "input checks").
Backup before this change: blog/itc/calc-page-live-2027-01-01b.html (restore it to undo only the input checks;
restore blog/itc/calc-page-before-2027-01-01.html to undo all of today's calculator changes).

## Update 9 – Single total capped at gross salary (2027-01-01)
Old-regime "Single total" can no longer exceed gross annual salary (UI cap + engine cap + red input note).
Backup before this change: blog/itc/calc-page-live-2027-01-01c.html

## Update 10 – Other allowances cap + note alignment (2027-01-01)
"Other taxable allowances (monthly)" can no longer exceed the special allowance left after basic and HRA (UI cap,
engine cap, input note). Basic-salary check note now sits below the field. Backup before: blog/itc/calc-page-live-2027-01-01d.html

## Update 11 – Calculator UI/UX audit fixes (2027-01-01)
Hero buttons, tabs layout, neutral inputs, hidden-field checks, limit restore, mobile results bar,
sidebar under the calculator on 1025-1439px laptops and sticky on wide screens (page-level CSS, this page only).
Backup before: blog/itc/calc-page-live-2027-01-01e.html
  (Follow-up same day: results bar now watches the results summary, so it stays hidden when results sit beside the inputs.
   Backup before the follow-up: blog/itc/calc-page-live-2027-01-01f.html)

## Update 12 – Act reader on page + Print button removed (2027-01-01)
"Read online" opens the Income-tax Act inside the page (PDF.js from cdnjs, PDF served from jsDelivr mirror of the GitHub file),
with page jump, zoom, search and download. "Download PDF" downloads without leaving the page. Hero "Print" button removed.
Backup before: blog/itc/calc-page-live-2027-01-01g.html

## Update 13 – Explore All Articles: fast loading (2027-01-01)
Page ID 5405234522286553618. Added to the page content: early feed fetch (window.__feed1) with a 6-hour browser copy,
a loading placeholder that swaps into the real filter panel, and category pills that fit one row (tight mode, wrap only if needed).
Original page content: blog/explore/explore-page-before-2027-01-01b.html (restore it to undo everything).

## Update 14 – Mobile menu drawer scrolling (2027-01-01)
Theme: drawer fixed to screen height (100dvh) with inner scrolling below 1200px, and opened sections scroll into view.
Backup before: blog/nav/theme-live-2027-01-01g.xml (intermediate save: theme-new-2027-01-01h.xml; final: theme-new-2027-01-01i.xml).

## Update 15 – Mobile menu: close button, no Quick links, one-row socials, page overflow fix (2027-01-01)
Theme: X close button beside the open drawer, drawer width min(336px,84vw), Quick links removed from the drawer,
drawer socials always one row, sidebar "Stay Connected" icons one row under 1024px (fixed 50px page overflow on phones).
Backup before: blog/nav/theme-new-2027-01-01i.xml (live theme before this save). Saved: theme-new-2027-01-01l.xml
