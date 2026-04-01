# Data Schema Migration Design

## Summary

The data schema changed from string-keyed/string-valued dictionaries to ID-keyed dictionaries with foreign key references (commit `1a20460`). This spec covers updating all consumer files to work with the new schema.

## Key Schema Changes

| Type | Old | New |
|------|-----|-----|
| Dict keys | `file_name` string | `id.toString()` |
| `BackgroundItem.location` | `string` (path like `"niji/home"`) | `number` (FK of LocationItem) |
| `LocationItem` key | path string | `id.toString()`, hierarchy lives in `name` field |
| `SpriteItem.schedule` | `string[]` (e.g. `["jog","club"]`) | `number[]` (FKs of ScheduleTag) |
| `SpriteItem.temperature` | `string[]` (e.g. `["hot","warm"]`) | `number[]` (FKs of TemperatureTag) |
| `SpriteItem.season` | `string[]` | replaced by `start_month`/`end_month` |
| New data constants | — | `SCHEDULE_DATA`, `TEMPERATURE_DATA` |

## Design

### 1. ScenarioStore Type Changes (`store/types.ts`)

```ts
export interface ScenarioStore {
  schedule: number | null;          // was string union
  currMonth: number | null;         // was season: "summer" | "winter" | null
  temperature: number | null;       // was string union
  updateTime: number;
  currDress: number | null;         // was string (file_name)
  dressOverwrite: number | null;    // was string (file_name)
  currBackground: number | null;    // was string (file_name)
  backgroundOverwrite: number | null; // was string (file_name)
  // action signatures update to accept number | null
}
```

`useScenarioStore.ts` — update field names (`season` -> `currMonth`) and setter types. Do NOT modify `initData` parsing.

### 2. New File: `src/utils/dataHelpers.ts`

Shared lookup helpers over `*_DATA` constants. All are pure functions, no caching.

**Location helpers:**
- `getLocationById(id: number): LocationItem`
- `getLocationNameById(id: number): string` — returns the `name` path string
- `getLocationIdByName(name: string): number` — reverse lookup for menu clicks
- `getLocationChildren(parentPath: string): LocationItem[]` — filters LOCATION_DATA where `name` starts with `parentPath` and depth = parentPath depth + 1. When `parentPath` is `""`, returns root locations (depth 1, no `/` in name).

**Background helpers:**
- `getBackgroundById(id: number): BackgroundItem`
- `getBackgroundsByLocationId(locationId: number): BackgroundItem[]`

**Sprite helpers:**
- `getSpriteById(id: number): SpriteItem`
- `getSpritesByScheduleTag(scheduleTagId: number): SpriteItem[]`
- `getSpritesByScheduleAndTemp(scheduleTagId: number, tempTagId: number): SpriteItem[]`

**Tag name helpers (for menu display text):**
- `getTemperatureName(id: number): string` — from `TEMPERATURE_DATA`
- `getScheduleTagName(id: number): string` — from `SCHEDULE_DATA`

### 3. Consumer File Changes

#### `handleDressMenu.ts`
- `listSchedule()` — collect unique schedule tag IDs (`number[]`) from SPRITE_DATA
- Menu items use `getScheduleTagName(id)` for display text (replaces `SPRITE_SCHEDULE_MAP`)
- `dressOverwrite` is `number | null` — use `getSpriteById()` for lookups
- `handleSelectSchedule(scheduleId: number)` — uses `getSpritesByScheduleTag()`
- `handleSelectTemperature(scheduleId, tempId)` — uses `getSpritesByScheduleAndTemp()`
- `handleSelectDress(id: number)` — calls `setDressOverwrite(id)`
- Active state: `getSpriteById(dressOverwrite)?.schedule.includes(scheduleId)`

#### `handleBackgroundMenu.tsx`
- Root locations: `getLocationChildren("")` for depth-1 locations
- `isHere` check: resolve current background's location ID -> name -> `startsWith(loc.name)`
- Child navigation: `getLocationChildren(parentName)` for sub-locations
- Leaf level: `getBackgroundsByLocationId(locationId)` for background list
- `setBackgroundOverwrite(background.id)` instead of `file_name`
- Back button logic unchanged (path string splitting on location `name`)

#### `Map.tsx`
- `backgroundData` = `getBackgroundById(backgroundOverwrite || currBackground)`
- Location coords: `getLocationById(backgroundData.location)` for lat/lng
- Marker name: `getLocationNameById(backgroundData.location)`

#### `Background.tsx`
- `displayBackground` is `number | null` (ID)
- Image URL: `getBackgroundById(displayBackground).file_name` to build URL
- Loading message: `getLocationNameById(getBackgroundById(...).location)` for display text

### 4. Removals

- `SPRITE_SCHEDULE_MAP` and `SPRITE_TEMPERATURE_MAP` from `src/utils/i18n.ts` — replaced by `SCHEDULE_DATA` / `TEMPERATURE_DATA` lookups
- Re-export of these maps from `src/utils/constants.ts`

### 5. Constants Fix

`SCHEDULE_DATA` in `constants.ts` is currently typed as `LocationData` — should be `ScheduleData`.

## Files Modified

| File | Change |
|------|--------|
| `src/store/types.ts` | ScenarioStore fields to `number \| null`, rename `season` to `currMonth` |
| `src/store/useScenarioStore.ts` | Field name + setter type updates (not initData) |
| `src/utils/dataHelpers.ts` | **New** — shared lookup helpers |
| `src/utils/constants.ts` | Fix SCHEDULE_DATA type, remove i18n re-exports |
| `src/utils/i18n.ts` | Delete (or empty) — maps no longer needed |
| `src/utils/configHandlers/handleDressMenu.ts` | ID-based sprite lookups, use dataHelpers |
| `src/utils/configHandlers/handleBackgroundMenu.tsx` | ID-based location/background lookups, use dataHelpers |
| `src/components/map/Map.tsx` | ID-based lookups via dataHelpers |
| `src/components/livelyContent/Background.tsx` | ID-based lookups via dataHelpers |
