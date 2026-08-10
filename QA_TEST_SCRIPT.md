# My Golf Bag — QA Test Script

**Tester:** Mark (QA)  
**App version:** 1.0.0  
**Platform:** iOS Simulator / physical device (Expo)  
**Build:** `npm run ios` or Expo Go via `npm start`  
**Date:** 2026-08-10

---

## Test environment setup

| Item | Requirement |
|------|-------------|
| Device | iPhone simulator (iOS 18+) or physical iPhone/iPad |
| Fresh state | Optional: Settings → Reset to factory defaults before TC-01 |
| Network | Not required (fully offline app) |
| Data store | AsyncStorage key `@my-golf-bag/data` |

### Pre-flight checklist

- [ ] App launches without crash
- [ ] Loading spinner appears briefly, then My Bag screen loads
- [ ] Default unit is **Metres** (`m` suffix) on first launch
- [ ] 13 default clubs visible (Driver through Lob Wedge)
- [ ] All Avg/PB columns show `—` on fresh install

---

## TC-01 — Add clubs (names + Avg/PB distances)

**Objective:** Verify new clubs can be added with name and distance fields.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1.1 | On My Bag, tap **+ Add club** | Club screen opens; title shows "Club" |
| 1.2 | Leave name empty, tap **Save club** | Alert: "Club name required" |
| 1.3 | Enter name `Rescue 4`, Avg `185`, PB `200`, tap **Save club** | Returns to My Bag; Rescue 4 appears at bottom of list |
| 1.4 | Verify distances | Avg shows `185m`, PB shows `200m` (metres default) |
| 1.5 | Tap **+ Add club** again | Club screen opens |
| 1.6 | Add `52° Wedge`, Avg `95`, PB `105`, save | Club appears in list with correct values |
| 1.7 | Tap **+ Add club**, add `Chipper`, leave distances blank, save | Club appears; Avg and PB show `—` |
| 1.8 | Attempt to add another club named `rescue 4` (different case) | Alert: "Duplicate club" — save blocked |

**Pass criteria:** Three new clubs saved; distances display correctly; duplicate names rejected.

---

## TC-02 — Edit a club (change distance, save)

**Objective:** Verify existing club data can be updated and persists in the list.

| Step | Action | Expected result |
|------|--------|-----------------|
| 2.1 | On My Bag, tap **Rescue 4** row | Edit screen opens with prefilled name and distances |
| 2.2 | Change Avg from `185` to `190`, tap **Save club** | Returns to My Bag |
| 2.3 | Verify Rescue 4 row | Avg shows `190m`, PB still `200m` |
| 2.4 | Tap **7 Iron**, change PB to `155`, save | 7 Iron PB updates to `155m` |
| 2.5 | Tap **7 Iron** again | Edit screen shows Avg unchanged, PB `155` |

**Pass criteria:** Edited values appear immediately on bag screen and survive re-opening the edit screen.

---

## TC-03 — Delete a club

**Objective:** Verify club removal with confirmation.

| Step | Action | Expected result |
|------|--------|-----------------|
| 3.1 | Tap **Chipper** row | Edit screen opens |
| 3.2 | Tap **Delete club** | Confirmation alert: "Remove Chipper from your bag?" |
| 3.3 | Tap **Cancel** | Alert dismisses; still on edit screen |
| 3.4 | Tap **Delete club** again, tap **Delete** | Returns to My Bag |
| 3.5 | Scroll/find Chipper in list | Chipper no longer present |
| 3.6 | Open **+ Add club** (new club screen) | No Delete button visible (new clubs only) |

**Pass criteria:** Club removed after confirmed delete; cancel preserves club.

---

## TC-04 — Switch yards ↔ metres (Settings)

**Objective:** Verify unit toggle converts all saved distances and updates display suffix.

**Conversion factor:** 1 yard = 0.9144 metres (values rounded to nearest integer).

| Step | Action | Expected result |
|------|--------|-----------------|
| 4.1 | Note Rescue 4: Avg `190m`, PB `200m` | Baseline recorded |
| 4.2 | Tap header **Settings** (gear icon) | Settings screen opens |
| 4.3 | Tap **Yards** | Yards option highlighted (dark green) |
| 4.4 | Navigate back to My Bag | All distances show `yd` suffix |
| 4.5 | Verify Rescue 4 | Avg ≈ `208yd` (190 ÷ 0.9144 ≈ 208), PB ≈ `219yd` |
| 4.6 | Verify 7 Iron PB | `155m` → ≈ `170yd` |
| 4.7 | Return to Settings, tap **Metres** | Metres option highlighted |
| 4.8 | Return to My Bag | Rescue 4 Avg back to `190m`, PB `200m` (round-trip) |

**Reference conversions (metres → yards, rounded):**

| Metres | Expected yards |
|--------|----------------|
| 190 | 208 |
| 200 | 219 |
| 155 | 170 |
| 185 | 202 |

**Pass criteria:** All clubs convert; suffix changes; round-trip restores original values.

---

## TC-05 — Reorder clubs (drag)

**Objective:** Verify long-press drag reorder updates club order and persists.

| Step | Action | Expected result |
|------|--------|-----------------|
| 5.1 | On My Bag, **long-press** (≈350 ms) **Rescue 4** row | Reorder mode activates; drag handle (≡) appears on rows |
| 5.2 | Drag **Rescue 4** above **7 Iron** | Row moves visually; highlight while dragging |
| 5.3 | Release drag | Reorder mode exits; new order visible |
| 5.4 | Verify position | Rescue 4 now appears before 7 Iron |
| 5.5 | Long-press any row, then **tap** a row (don't drag) | Reorder mode exits without navigation |
| 5.6 | Tap a row (no long-press) | Navigates to edit screen (normal mode) |

**Pass criteria:** Drag changes visible order; tap-in-reorder-mode exits without editing.

---

## TC-06 — Persistence after force-quit

**Objective:** Verify AsyncStorage survives app termination.

| Step | Action | Expected result |
|------|--------|-----------------|
| 6.1 | Confirm current state: Rescue 4 position, Avg `190m` (or `208yd` if yards), Chipper deleted, unit setting noted | Baseline recorded |
| 6.2 | **Force-quit** the app (iOS: swipe up from app switcher) | App terminates |
| 6.3 | Reopen My Golf Bag from home screen | App launches normally |
| 6.4 | Verify club list | All clubs present except deleted Chipper |
| 6.5 | Verify Rescue 4 distances and position | Match pre-quit state |
| 6.6 | Verify unit setting | Same as before quit (yards or metres) |
| 6.7 | Tap Rescue 4 | Edit screen shows saved Avg/PB values |

**Pass criteria:** No data loss after force-quit and relaunch.

---

## TC-07 — Regression / edge cases (optional)

| ID | Scenario | Expected |
|----|----------|----------|
| 7.1 | Enter negative distance on edit screen | Alert: "Invalid average" or "Invalid PB" |
| 7.2 | Enter text in distance field | Validation alert on save |
| 7.3 | Tap Avg info (ⓘ) on bag header | Alert: "Your typical distance with this club." |
| 7.4 | Tap PB info (ⓘ) | Alert: "Your personal best (longest) distance..." |
| 7.5 | Tap Help (header) | Usage instructions alert |
| 7.6 | Settings → Reset to factory defaults → confirm | 13 default clubs, all distances `—`, metres restored |
| 7.7 | Add 14th+ club | "Scroll for more clubs" hint appears; list scrolls |

---

## Test execution log

| TC | Description | Result | Tester | Date | Notes |
|----|-------------|--------|--------|------|-------|
| TC-01 | Add clubs | ☐ Pass ☐ Fail | | | |
| TC-02 | Edit club | ☐ Pass ☐ Fail | | | |
| TC-03 | Delete club | ☐ Pass ☐ Fail | | | |
| TC-04 | Unit conversion | ☐ Pass ☐ Fail | | | |
| TC-05 | Reorder clubs | ☐ Pass ☐ Fail | | | |
| TC-06 | Force-quit persistence | ☐ Pass ☐ Fail | | | |
| TC-07 | Edge cases | ☐ Pass ☐ Fail | | | |

---

## Automated test coverage (Jest)

Run: `npm test`

Automated tests mirror TC-01 through TC-06 at the logic/storage layer:

- Unit conversion (`lib/units.ts`, `convertClubsUnit`)
- CRUD operations (add, edit, delete clubs)
- Reorder (`sortOrder` updates)
- AsyncStorage save/load round-trip (persistence)

**Note:** TC-05 drag UI and TC-06 force-quit require manual device testing; automated tests verify the underlying persistence and reorder data layer.

---

## Sign-off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| QA Lead | Mark | | |
| Developer | | | |
| Product | | | |
