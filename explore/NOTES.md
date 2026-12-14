# Satu Pintu — three expressions, one review

These are isolated experiments. They are not the website, and nothing outside
`explore/` was changed. Open `explore/index.html` in a browser, or serve the
folder (`python -m http.server` from `explore/`).

Each page has a top bar with two controls:

- **Varian** switches the composition. Only one is shown at a time.
- **Lebar** sets the simulated viewport: desktop, 834 px, 390 px.

Every variant carries a "Kenapa komposisi ini" note. It states the reason, the
risk, and what is still undecided. Read those notes as part of the review.

---

## What is real, and what is illustration

| Item | Source |
|---|---|
| Colours, radii, spacing, type weights | `lib/core/theme/app_palette.dart`, `app_tokens.dart`, `home_palette.dart`, `merchant_hero.dart`, `auth_surface.dart` |
| Font | Plus Jakarta Sans, the five bundled TTFs, copied from `assets/fonts` |
| Spark, halftone dots, shop, parcel | `assets/icons` — copied, not redrawn |
| Galon, keranjang, pintu, foto bukti | New flat drawings, same construction as `auth_welcome_scene.dart`: flat fills, one darker tint, flat shadow, no outline |
| Stage names and status words | `lib/core/utils/status_maps.dart` |
| Receipt rows and wording | `lib/features/customer/.../customer_receipt_page.dart` |
| Merchant, prices, radius, hours | `scripts/data/batam-catalog.mjs` (QnC Laundry NBL Baloi, 88Laundry, depot Tiban Indah) |
| Order code, times, PIN | Illustrated. Every card that shows them says so. |

No percentage, user count or rating appears anywhere. The only numbers are
prices, counts from the seeded catalogue, and times inside a labelled example.

---

## 1. Hero — what each composition tests

**H1 Pintu.** A warm idea in words plus a drawn doorway. Tests whether the
welcome scene can carry a full-width hero. It is the most "LagiButuh" of the
four and the least like a delivery landing page.

**H2 Harga.** No illustration at all. The page is type, a lime field, and a real
price board with merchant names. Tests the design brief's own claim that strong
type and space are enough. It is the most confident and the most direct answer
to the survey's 78% demand for visible prices. This is the boldest option and
the one most likely to feel unlike anything else in the category.

**H3 Rak.** Three objects on one ground line: the gallon, the basket, the shop.
Tests object-first illustration and a smaller headline. It reads fastest on a
phone because the objects and prices are the message.

**H4 Pesanan.** The product is the hero. A real order card with code, status,
weight, total. Tests whether the app's own information is persuasive enough.
Highest information density, lowest risk of looking decorative.

**Recommendation: H1 as the opening, with H2's price board directly beneath it.**
Reason: H1 says what the product is; the board proves the promise in the first
scroll. H4 belongs further down, next to the journey, where the order card has
context. H3 is the best fallback if the drawn doorway proves too soft for a
business audience.

**Headline.** The page carries six candidates, each tested for length and for
how many lines it takes at 390 px. Two are rejected with reasons. The strongest
pairing is "Pintu rumahmu jadi tempat barang datang." (warmth, and it names the
home) with "Tahu harganya sebelum dipesan." as the second beat. The weakest
family is anything containing "layanan harian", "platform" or "sekali pesan" —
it is the vocabulary of competitors.

---

## 2. Order journey

**J1 Rel.** The product's own rail, widened. Five stages, real stage words,
times, a courier name, the `KINI` marker and the note strip. It survives 390 px
by dropping the per-stage notes and keeping the strip below. This is the lowest
risk and the most authentic.

**J2 Catatan waktu.** The rail's evidence, as a ledger. Times in tabular figures,
future rows greyed with `±`. Strongest for the "this is a record, not an
animation" claim. Weakest as a standalone opener.

**J3 Rute.** A drawn route: home to shop to home. It explains the thing the rail
cannot — the order travels twice — and it is unmistakably not a progress bar.
Risk: it needs stage numbers to read as a sequence, and it is one expressive
move, so it cannot share a screen with another.

**J4 Dua sisi.** One rail, two vocabularies: what the customer sees, and what the
shop does. This is the most distinctive idea in the set, because competitors
have no backstage to show. At 390 px the second row does not fit, so the phone
shows one "you see / shop does" strip for the current stage only.

**Recommendation: J1 as the page's journey, J4 as the trust block after it.**
J1 keeps the workflow exactly as the app draws it; J4 adds depth without a second
rail. Keep J2 as the treatment for the evidence line under the receipt. Do not
ship J3 and J1 on the same page: two journey graphics compete.

Mobile rule applied everywhere: the rail never becomes a stack of steps. It
keeps five columns, 11 px labels, and moves detail into the strip below.

---

## 3. Proof and certainty

**P1 Struk.** The e-receipt at page scale, including the estimate line above the
actual total, and `Ongkir Rp0` with its condition. One lime row, `blueDark` ink.
This is the most credible single artifact the product owns.

**P2 Serah terima.** Two handovers, each with its own evidence: pickup photo,
then PIN plus delivery photo. Explains why the promise is stronger than "we
deliver".

**P3 Tiga jaminan.** Three claims with three small artifacts: a price table, a
6 kg → 7,5 kg change with the rupiah delta, and a PIN box with a photo. This is
the only variant that explains the reweigh rule, which is where most trust
breaks in laundry.

**P4 Album bukti.** Four timed records of one order. Makes the work visible and
states who can see the photos. Risk: four boxes drift toward a gallery.

**Recommendation: P1 first (the receipt), then P3's second row (the weight
change) as a single focused block, then P2's PIN and delivery photo.** That
order answers the three questions in the order a first-time visitor asks them:
what will it cost, will the weight surprise me, how do I know it arrived. P4 is
the best fit for a "for store owners" sub-page, where showing the record of work
is the selling point.

---

## Open decisions carried into the next step

1. **The wordmark.** The header in these prototypes uses the spark plus plain
   type. The shipped `brand_logo.svg` is a heavy multi-colour trace that will not
   hold at 20 px. One clean two-colour lock-up is needed before the real page.
2. **Numbers in public copy.** "26 usaha, 19 laundry, 7 depot" comes from the
   seeded catalogue. Confirm that this snapshot may be published and when it
   must be refreshed.
3. **Depot price honesty.** Laundry prices are published rates. Depot prices are
   indicative. The prototypes label this. Keep the label or drop the price — do
   not print an indicative figure as a promise.
4. **Photography.** The proof photos here are diagrams. For launch, either real
   captures from the app or clearly labelled diagrams. No stock.
5. **Guest catalogue link.** Every primary button points at `#` in the
   prototype. It must open the guest catalogue with a UTM tag; that path is not
   yet tested.
6. **Allergy to blue?** These three blocks use lime, white and one blue call to
   action, with no blue band. The blue band (store owners) is still part of the
   page, but it was not part of this review.

## What these prototypes do not prove

- They are static. No button works, no route loads, no analytics fires.
- They were built in Chromium-sized viewports, not on a real phone. Tap targets
  are sized to the 48 px rule but were not used with a thumb.
- The type scale was checked at 390 / 834 / 1440 by switching the width, not by
  reading on a low-end Android device.
- Contrast was taken from the measured values in `DESIGN_SYSTEM.md`; it was not
  re-measured here.
