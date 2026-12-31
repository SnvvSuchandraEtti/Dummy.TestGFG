<p align="center">
  <img src="screenshots/hero-banner.svg" alt="GFG Study Vault — DSA Solutions Explorer" width="100%" />
</p>

# GFG Study Vault (`Dummy.TestGFG`)

A cross-platform searchable explorer for 36 GeeksforGeeks practice solutions across C++, Python, and Java — keeping every original `Difficulty: *` folder completely intact.

**Type:** Learning series / practice archive (HTML / CSS / JS + C++ / Python / Java)

![GFG Study Vault desktop grid at 1440px](screenshots/after-grid-1440.png)

<details>
<summary>More screenshots (dark-mode modal and mobile)</summary>

| Solution modal, dark mode (1440px) | Mobile (375px) |
| --- | --- |
| ![Modal dark](screenshots/after-modal-dark-1440.png) | ![Mobile](screenshots/after-mobile-375.png) |

</details>

## What it does

Adds a zero-dependency browser vault (`index.html`) directly beside the GeeksforGeeks-synced folders so anyone — including Windows users, where `:` in `Difficulty: Basic/` prevents normal `git checkout` — can search, inspect, and copy all 36 submitted solutions.

## Archive breakdown (verified from the repository tree)

- **Total problems / solutions:** `36`
  - Basic: `2`
  - Easy: `15`
  - Medium: `18`
  - Hard: `1`
- **Languages:**
  - C++: `17`
  - Python: `14`
  - Java: `5`

## Features

- **Cross-platform browsing**: Reads `problems.js` (generated directly from the repository's Git tree) without needing Windows-incompatible folder checkouts.
- **Search & filters**: Search by title, language, or source code (`/` shortcut), filter by difficulty chip (`All`, `Basic`, `Easy`, `Medium`, `Hard`) and language dropdown.
- **Solution modal**: Displays the original folder path, problem statement preview, verbatim solution code, `Copy code`, `Open on GfG ↗`, `Mark reviewed` (`localStorage`), and `← Previous` / `Next →` navigation (`Esc` closes modal).
- **Light & dark themes**: Responsive grid verified at `1440px` and `375px` with zero horizontal overflow.

## Tech used

- Plain HTML5, CSS3, and vanilla JavaScript (zero build step, zero runtime dependencies)
- Original submitted solutions in C++, Python, and Java

## Project structure

```text
index.html         GFG Study Vault shell, toolbar, modal, and metadata
styles.css         Forest emerald & ivory responsive light/dark stylesheet
app.js             Card grid, filters, search, modal navigation, copy, localStorage tracking
problems.js        Snapshot of all 36 problems and solutions extracted from the Git tree
favicon.svg        Custom 2x2 grid favicon
Difficulty: */     Original GfG-to-GitHub folders preserved untouched (4 difficulty dirs, 72 files)
22A91A0570.png     Original root image preserved untouched
screenshots/       Verified screenshots at 1440px (light/dark modal) and 375px
```

## How to run it

On Windows (where `Difficulty: *` folders fail checkout), pass `--no-checkout` to inspect or download just the vault files:

```bash
git clone --no-checkout https://github.com/SnvvSuchandraEtti/Dummy.TestGFG.git
cd Dummy.TestGFG
git checkout HEAD -- index.html styles.css app.js problems.js favicon.svg README.md screenshots
```

On macOS or Linux, a regular clone works directly:

```bash
git clone https://github.com/SnvvSuchandraEtti/Dummy.TestGFG.git
cd Dummy.TestGFG
```

Then open `index.html` in any browser (or serve locally with `npx --yes serve .`).

## What was improved

| Area | Original (`original-before-upgrade`) | Upgraded |
| --- | --- | --- |
| Windows accessibility | Checkout failed due to `:` in `Difficulty: *` folder names | Added **GFG Study Vault** so all 36 solutions are readable on any OS without renaming or deleting original folders |
| Discoverability | No master problem list, difficulty counts, or language filter | Searchable, filterable card grid with exact counts and modal code viewer |
| Documentation | Minimal README | Full README with verified counts, Windows instructions, custom favicon, and screenshots |

The pre-upgrade state remains preserved at Git tag `original-before-upgrade`.

## Known limitations

- Because `Difficulty: *` folders retain their original colons to avoid breaking GfG auto-sync, Windows users still cannot check out those raw directories directly (use the vault `index.html` instead).
- Solutions are GeeksforGeeks submission snippets without a local test runner.
- `problems.js` is a static snapshot generated from the Git tree; regenerate it if new submissions are synced.
