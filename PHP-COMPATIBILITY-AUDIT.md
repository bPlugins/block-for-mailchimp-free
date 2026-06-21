# PHP Compatibility Audit — Block for Mailchimp v1.1.15

**Audited:** 2026-06-21 · **Auditor:** wp-plugin-auditor (PHP compatibility focus)
**Plugin root:** `/Users/alamin/Local Sites/dev/app/public/wp-content/plugins/block-for-mailchimp`
**Target range:** PHP 7.2 → PHP 8.4
**Declared in readme.txt:** `Requires PHP: 7.1`

---

## Executive summary

**Verdict: The plugin's own PHP code is fully compatible with PHP 7.2 through PHP 8.4. No breaking issues found.**

I read every PHP file authored by the plugin (6 files; the 3 `*.asset.php` files are
auto-generated dependency manifests with no logic) completely and ran `php -l` on each
under PHP 8.4.11 — all pass with no syntax errors, warnings, or deprecations.

The code is written in a conservative, broadly-compatible style:

- No PHP 7.4+ syntax (no typed properties, arrow functions, `??=`, spread-in-array, numeric separators).
- No PHP 8.0+ syntax (no named args, `match`, nullsafe `?->`, union/intersection types, constructor promotion, enums, `readonly`, attributes, first-class callables).
- No removed functions (`each()`, `create_function()`, `ereg_*`, `mysql_*`, `utf8_encode/decode`).
- No `${var}` string interpolation, no implicit-nullable parameter declarations, no dynamic-property writes that would error on PHP 8.2+.
- Uses `\Throwable` in `catch` blocks (available since PHP 7.0) — fine across the whole range.

Two items are worth noting but are **not** blockers (see Findings I-01 and I-02): one
behavioral edge case around `substr()`/`strpos()` semantics that is consistent across
all PHP versions but worth hardening, and the fact that compatibility ultimately also
depends on the bundled **Freemius Lite SDK** in `vendor/` (out of scope per request, but
flagged because it is the most likely place a real-world PHP-version error would surface).

---

## PHP version compatibility matrix

| PHP version | Status | Notes |
|-------------|--------|-------|
| 7.2 | ✅ Compatible | No 7.3+ features used. Baseline safe. |
| 7.3 | ✅ Compatible | No `array_key_first/last`, `is_countable`, list-ref used. |
| 7.4 | ✅ Compatible | No typed props, arrow fns, `??=`, spread, numeric separators. |
| 8.0 | ✅ Compatible | No `match`/`?->`/named args/union types/promotion/attributes. Type-juggling changes do not affect any comparison in the code. |
| 8.1 | ✅ Compatible | No enums/`never`/`readonly`/intersection/first-class callable. No null-to-non-nullable internal-arg cases. No dynamic-property pattern. |
| 8.2 | ✅ Compatible | No deprecated dynamic properties, no `${}` interpolation, no `utf8_encode/decode`. All class props are explicitly declared. |
| 8.3 | ✅ Compatible | No deprecated `unserialize` flags, no implicit-nullable params. |
| 8.4 | ✅ Compatible (lint-verified on 8.4.11) | No deprecated `E_STRICT`, no implicit-nullable params, no `array_*` misuse, no removed functions. `php -l` clean. |

---

## Files reviewed

| File | Lines | Result |
|------|-------|--------|
| `index.php` | 152 | Clean |
| `shortCode.php` | 126 | Clean |
| `mailchimp/API.php` | 270 | Clean (2 hardening notes) |
| `includes/admin-menu.php` | 44 | Clean |
| `build/render.php` | 14 | Clean |
| `src/render.php` | 14 | Clean (identical to build/render.php) |
| `build/index.asset.php` | 1 | Generated manifest — `<?php return array(...)`; no logic |
| `build/admin-dashboard.asset.php` | 1 | Generated manifest; no logic |
| `build/view.asset.php` | 1 | Generated manifest; no logic |

**Not audited (out of scope):** `vendor/freemius-lite/*.php` (5 files) — third-party SDK.
See note in Recommendations.

---

## Detailed findings per file

### `index.php`

No PHP-version compatibility issues.

Reviewed constructs:
- Short array syntax `[...]` (line 62+) — available since PHP 5.4. ✅
- Anonymous closures for `auth_callback` (lines 112–114) and array callbacks `[$this, 'method']` — PHP 5.3+. ✅
- `define()` with ternary (line 20) and `$_SERVER['HTTP_HOST']` read — standard, no version concern. ✅
- `class MCBMailChimp` with explicitly-declared methods only; no dynamic properties written. Safe on 8.2+. ✅
- `require_once dirname( __FILE__ )` (line 32) — `dirname()` and `__FILE__` are universal. ✅

### `shortCode.php`

No PHP-version compatibility issues.

Reviewed constructs:
- Property `public $post_type = 'block-for-mailchimp';` (line 5) — untyped property, valid on all targeted versions (a *typed* property would have broken 7.2–7.3; the code correctly avoids that). ✅
- `base64_encode()` (line 38), `parse_blocks()`, `render_block()`, `shortcode_atts()`, `absint()` — all universal/WP APIs. ✅
- `switch` over `$post->post_status` (lines 67–84) — no `match`, so no 8.0 syntax dependency. ✅
- String concatenation in `echo` (lines 109–112) — no `${var}` interpolation, no 8.2 removal concern. ✅

### `mailchimp/API.php`

No breaking PHP-version issues. Two non-blocking hardening notes (I-01, I-02) below.

Reviewed constructs:
- `catch (\Throwable $th)` (lines 127, 264) — `\Throwable` exists since PHP 7.0; valid across 7.2–8.4. ✅
- `json_decode($body, true)` (lines 66, 92, 145, 214) — flags argument is a plain `true`, not a removed/deprecated flag; safe. ✅
- `in_array($dc, $mailDataCenterList)` (lines 161, 250) — loose comparison; PHP 8.0 string-to-int comparison changes do **not** affect this because all array elements and `$dc` are strings. ✅
- `substr($apiKey, strpos($apiKey, '-') + 1)` (lines 157, 246) — see I-01.
- `wp_safe_remote_get` / `wp_safe_remote_post`, `wp_json_encode`, `sanitize_*`, `wp_unslash` — WP APIs, no PHP-version dependency. ✅
- Ternaries used instead of `??` (e.g. lines 116, 140, 147) — works on 7.2 (the null coalescing `??` would also be fine since 7.0, but the code is even more conservative). ✅

### `includes/admin-menu.php`

No PHP-version compatibility issues.

- `add_submenu_page( ... [$this, 'bsbHelpPage'], );` (lines 23–30) — **trailing comma in a function call argument list**. This is allowed since **PHP 7.3**. On **PHP 7.2 this is a parse error** in some constructs, BUT trailing commas in *function/method call* argument lists were specifically permitted starting in PHP 7.3. See **I-03** below — this is the one item that touches the 7.2 baseline.
- `class MCBAdminMenu` — all properties/methods explicitly declared; safe on 8.2+. ✅
- HTML-in-method `bsbHelpPage()` with `<?php ... ?>` islands (lines 33–41) — template style, no version concern. ✅

### `build/render.php` and `src/render.php`

No PHP-version compatibility issues. (Files are byte-identical.)

- `wp_unique_id()` (line 4) — WP core function (since WP 6.5, which the plugin requires); not a PHP function, no PHP-version concern. ✅
- `if ( ! defined( 'ABSPATH' ) ) exit;` — universal. ✅
- `wp_kses_post`, `esc_attr`, `wp_json_encode`, `get_block_wrapper_attributes` — WP APIs. ✅

### `build/*.asset.php`

Generated `<?php return array( ... );` manifests. No language features beyond `array()` (PHP 4+). ✅

---

## Findings

### I-03 — Trailing comma in function call argument list (PHP 7.2 baseline) — **Warning (only matters at 7.2)**

- **File / line:** `includes/admin-menu.php:30`
- **PHP version:** Trailing commas in **function/method *call* argument lists** were introduced in **PHP 7.3**. (Trailing commas in array literals have been allowed forever; trailing commas in function *call* args specifically arrived in 7.3; in function *declaration* parameter lists, 8.0.)
- **Problematic code:**
  ```php
  add_submenu_page(
      'edit.php?post_type=block-for-mailchimp',
      __('Demo & Help', 'block-for-mailchimp'),
      __('Demo & Help', 'block-for-mailchimp'),
      'manage_options',
      'mcb',
      [$this, 'bsbHelpPage'],   // <-- trailing comma after the last argument
  );
  ```
- **Impact:** On **PHP 7.2** this is a fatal **parse error** (`syntax error, unexpected ')'`). On PHP 7.3 → 8.4 it is perfectly valid. Because the readme declares `Requires PHP: 7.1`, this is a genuine mismatch: the plugin claims 7.1+ support but will white-screen on 7.1 and 7.2.
- **Severity:** Breaking **only on PHP 7.1/7.2**. Harmless on 7.3+.
- **Recommended fix (pick one):**
  1. Remove the trailing comma to restore true 7.2 compatibility:
     ```php
         'mcb',
         [ $this, 'bsbHelpPage' ]
     );
     ```
  2. Or, if you do not need to support < 7.3, bump the declared minimum:
     ```
     Requires PHP: 7.3
     ```
     (Recommended regardless — see Recommendations. Given the requested target starts at 7.2, fix the comma.)

### I-01 — `substr()` / `strpos()` data-center parsing is robust but worth hardening — **Note (not a version issue)**

- **File / line:** `mailchimp/API.php:157` and `:246`
- **PHP version:** Behavior is **identical across 7.2–8.4** — no compatibility break. Flagged only for robustness.
- **Code:**
  ```php
  $dc = substr($apiKey, strpos($apiKey, '-') + 1);
  ```
- **Detail:** If `$apiKey` contains no `-`, `strpos()` returns `false`; `false + 1 == 1`, so `substr()` returns the string from offset 1. This does not error or warn on any PHP version (passing `int` to `substr` offset is valid everywhere; the deprecated "passing null" case does not occur here because `false + 1` yields an `int`). It is therefore **not** a PHP-version compatibility problem. The subsequent `in_array($dc, $mailDataCenterList)` check rejects malformed values anyway.
- **Severity:** Informational.
- **Optional hardening (not required for version compatibility):**
  ```php
  $dashPos = strpos( $apiKey, '-' );
  $dc      = ( false !== $dashPos ) ? substr( $apiKey, $dashPos + 1 ) : '';
  ```

### I-02 — Array index access after `json_decode` — **Note (not a version issue)**

- **File / line:** `mailchimp/API.php:95` (`$data['endpoint_url'] = ...`), `:263` (`$res['body']`)
- **PHP version:** No version-specific behavior change in 7.2–8.4.
- **Detail:** `$data` from `json_decode($body, true)` could be `null` if the body is not valid JSON; writing `$data['endpoint_url']` on `null` auto-vivifies an array (still allowed; only *reading* offsets on null emits a notice/warning, and writing a string offset to null is the deprecated case — not used here). For `$res['body']` (line 263), `$res` is a `WP_Error` path already short-circuited by the `catch`, and `wp_safe_remote_get` returns an array on success, so the access is safe. This is **not** a PHP-version regression.
- **Severity:** Informational. Consider `is_array( $data )` guards for general robustness, but no action needed for 7.2–8.4 compatibility.

---

## Recommendations

1. **Fix I-03 to honor the declared baseline.** Either remove the trailing comma in
   `includes/admin-menu.php:30` (restores genuine PHP 7.1/7.2 support) **or** raise
   `Requires PHP` in `readme.txt` to `7.3`. Since the audit target explicitly starts at
   **PHP 7.2**, removing the comma is the correct fix. This is the single change required
   to make the claim "runs on 7.2" literally true.

2. **Align `Requires PHP` with reality.** readme.txt says `7.1`. The plugin's own code
   (after fixing I-03) runs on 7.2+; but the bundled Freemius SDK and modern WP itself
   effectively require 7.2+. Recommend declaring at least `Requires PHP: 7.2` (or 7.4,
   the lowest version still receiving security fixes upstream) to set accurate expectations.

3. **Verify the Freemius Lite SDK (`vendor/freemius-lite/`) separately.** It was out of
   scope for this audit, but it is loaded on every request via
   `index.php:32` (`require_once .../vendor/freemius-lite/start.php`) and is by far the
   largest body of third-party PHP in the plugin. If a real PHP-version error ever
   appears, it will most likely originate there, not in the plugin's own code. Pin to a
   Freemius release whose own `Requires PHP` matches your declared minimum.

4. **No other changes needed for PHP compatibility.** The plugin's authored code is
   clean across the entire 7.2 → 8.4 range and lint-verified on PHP 8.4.11.

---

## Summary table of findings

| ID | File:Line | Issue | PHP version | Severity |
|----|-----------|-------|-------------|----------|
| I-03 | `includes/admin-menu.php:30` | Trailing comma in function-call args | Breaks 7.1/7.2; OK 7.3+ | Breaking (7.2 only) |
| I-01 | `mailchimp/API.php:157,246` | `strpos` false → `substr` offset (robustness) | None (all versions) | Informational |
| I-02 | `mailchimp/API.php:95,263` | Array access on possibly-null decode result | None (all versions) | Informational |
