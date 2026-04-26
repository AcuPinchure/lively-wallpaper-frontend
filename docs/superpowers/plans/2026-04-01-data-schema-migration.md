# Data Schema Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate all consumer files from string-keyed/string-valued data access to ID-based lookups following the schema change in commit `1a20460`.

**Architecture:** Create a shared `dataHelpers.ts` module with pure lookup functions over `*_DATA` constants. Update `ScenarioStore` to use `number | null` IDs. Update all consumer components and config handlers to use the helpers.

**Tech Stack:** React 18, TypeScript, Zustand, MUI 6. No test framework configured — verify via `npm run build` (tsc + vite).

**Spec:** `docs/superpowers/specs/2026-04-01-data-schema-migration-design.md`

---

### Task 1: Fix `constants.ts` and remove `i18n.ts`

**Files:**
- Modify: `src/utils/constants.ts:36-39` (remove i18n re-exports), `src/utils/constants.ts:68-70` (fix SCHEDULE_DATA type)
- Delete: `src/utils/i18n.ts`

- [ ] **Step 1: Fix SCHEDULE_DATA type in constants.ts**

In `src/utils/constants.ts`, the import on line 1-2 and the SCHEDULE_DATA declaration on line 68-70 has the wrong type. Change:

```ts
// Line 1-2: update imports
import { BackgroundData, LocationData, ScheduleData } from "./types";
import { SpriteData, TemperatureData } from "./types";
```

```ts
// Line 68-70: fix type
export const SCHEDULE_DATA = JSON.parse(
  window.localStorage.getItem("scheduleData")!,
) as ScheduleData;
```

- [ ] **Step 2: Remove i18n re-exports from constants.ts**

Remove lines 36-39 in `src/utils/constants.ts`:

```ts
// DELETE these lines:
export {
  SPRITE_SCHEDULE_MAP,
  SPRITE_TEMPERATURE_MAP,
} from "./i18n";
```

- [ ] **Step 3: Delete i18n.ts**

Delete the file `src/utils/i18n.ts` entirely.

- [ ] **Step 4: Commit**

```bash
git add src/utils/constants.ts
git rm src/utils/i18n.ts
git commit -m "refactor: fix SCHEDULE_DATA type, remove unused i18n maps"
```

---

### Task 2: Update ScenarioStore types and store

**Files:**
- Modify: `src/store/types.ts:85-99`
- Modify: `src/store/useScenarioStore.ts:14-29`
- Modify: `src/components/DebugInfo.tsx:69`

- [ ] **Step 1: Update ScenarioStore interface in store/types.ts**

Replace lines 85-99 in `src/store/types.ts`:

```ts
export interface ScenarioStore {
  schedule: number | null;
  currMonth: number | null;
  temperature: number | null;
  updateTime: number;
  currDress: number | null;
  dressOverwrite: number | null;
  currBackground: number | null;
  backgroundOverwrite: number | null;
  updateScenario: () => void;
  setCurrentDress: (dress: number) => void;
  setCurrentBackground: (background: number) => void;
  setDressOverwrite: (dress: number | null) => void;
  setBackgroundOverwrite: (background: number | null) => void;
}
```

- [ ] **Step 2: Update useScenarioStore.ts field names**

In `src/store/useScenarioStore.ts`, rename `season` to `currMonth` on line 16. Do NOT modify the `initData` parsing or the `Omit` type on lines 4-12.

Change line 16 from:

```ts
  season: initData.season,
```

to:

```ts
  currMonth: initData.currMonth,
```

Also update the `Omit` generic type parameter list (lines 5-12) — replace `"setCurrentDress"` etc. to match, and update the field name in the Omit:

```ts
const initData = JSON.parse(localStorage.getItem("initStore")!)
  .scenario as Omit<
  ScenarioStore,
  | "updateScenario"
  | "setCurrentDress"
  | "setCurrentBackground"
  | "setDressOverwrite"
  | "setBackgroundOverwrite"
>;
```

(The Omit type stays the same since only field names in the non-function part changed, and Omit excludes the functions. The `season` -> `currMonth` rename is picked up automatically from the new `ScenarioStore` interface.)

- [ ] **Step 3: Update DebugInfo.tsx**

In `src/components/DebugInfo.tsx`, change line 69 from:

```ts
            season: scenarioStore.season,
```

to:

```ts
            currMonth: scenarioStore.currMonth,
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```

Expected: Build may fail due to handleDressMenu.ts and other consumers still using old string types. That's OK — those are fixed in subsequent tasks. If there are errors ONLY in the files we modified in this task, fix them before proceeding.

- [ ] **Step 5: Commit**

```bash
git add src/store/types.ts src/store/useScenarioStore.ts src/components/DebugInfo.tsx
git commit -m "refactor: update ScenarioStore to use ID-based number types, rename season to currMonth"
```

---

### Task 3: Create dataHelpers.ts

**Files:**
- Create: `src/utils/dataHelpers.ts`

- [ ] **Step 1: Create the helper file**

Create `src/utils/dataHelpers.ts` with the following content:

```ts
import {
  BACKGROUND_DATA,
  LOCATION_DATA,
  SCHEDULE_DATA,
  SPRITE_DATA,
  TEMPERATURE_DATA,
} from "./constants";

// --- Location helpers ---

export function getLocationById(id: number) {
  return LOCATION_DATA[id.toString()];
}

export function getLocationNameById(id: number): string {
  return LOCATION_DATA[id.toString()].name;
}

export function getLocationByName(name: string) {
  return Object.values(LOCATION_DATA).find((loc) => loc.name === name)!;
}

export function getLocationIdByName(name: string): number {
  return getLocationByName(name).id;
}

/**
 * Returns child locations one level deeper than parentPath.
 * - parentPath = "" -> returns root locations (no "/" in name)
 * - parentPath = "nijigasaki" -> returns "nijigasaki/home", "nijigasaki/park", etc.
 */
export function getLocationChildren(parentPath: string) {
  const parentDepth = parentPath === "" ? 0 : parentPath.split("/").length;
  return Object.values(LOCATION_DATA).filter((loc) => {
    const locDepth = loc.name.split("/").length;
    if (parentPath === "") {
      return locDepth === 1;
    }
    return loc.name.startsWith(parentPath + "/") && locDepth === parentDepth + 1;
  });
}

// --- Background helpers ---

export function getBackgroundById(id: number) {
  return BACKGROUND_DATA[id.toString()];
}

export function getBackgroundsByLocationId(locationId: number) {
  return Object.values(BACKGROUND_DATA).filter(
    (bg) => bg.location === locationId,
  );
}

// --- Sprite helpers ---

export function getSpriteById(id: number) {
  return SPRITE_DATA[id.toString()];
}

export function getSpritesByScheduleTag(scheduleTagId: number) {
  return Object.values(SPRITE_DATA).filter((sprite) =>
    sprite.schedule.includes(scheduleTagId),
  );
}

export function getSpritesByScheduleAndTemp(
  scheduleTagId: number,
  tempTagId: number,
) {
  return Object.values(SPRITE_DATA).filter(
    (sprite) =>
      sprite.schedule.includes(scheduleTagId) &&
      sprite.temperature.includes(tempTagId),
  );
}

// --- Tag name helpers ---

export function getTemperatureName(id: number): string {
  return TEMPERATURE_DATA[id.toString()].name;
}

export function getScheduleTagName(id: number): string {
  return SCHEDULE_DATA[id.toString()].name;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/utils/dataHelpers.ts
git commit -m "feat: add shared data lookup helpers for ID-based schema"
```

---

### Task 4: Migrate handleDressMenu.ts

**Files:**
- Modify: `src/utils/configHandlers/handleDressMenu.ts`

- [ ] **Step 1: Replace the full file content**

Replace the entire content of `src/utils/configHandlers/handleDressMenu.ts`:

```ts
import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";
import { SPRITE_DATA } from "@/utils/constants";
import { ChatOption } from "@/store/types";
import {
  getSpriteById,
  getSpritesByScheduleTag,
  getSpritesByScheduleAndTemp,
  getScheduleTagName,
  getTemperatureName,
} from "@/utils/dataHelpers";

const { setCurrMessage, setExpression, setOptions, setExpressionOverwrite } =
  useChatStore.getState();

const { setDressOverwrite } = useScenarioStore.getState();

const { setConfigMode } = useLayoutStore.getState();

function listScheduleTagIds(): number[] {
  const tagIds = new Set<number>();
  Object.values(SPRITE_DATA).forEach((sprite) => {
    sprite.schedule.forEach((id) => tagIds.add(id));
  });
  return Array.from(tagIds);
}

export default function handleDressMenu() {
  setConfigMode("dress");
  setOptions([
    {
      key: "face",
      type: "option",
      text: "變更表情",
      active: false,
      onClick: handleExpressionMenu,
    },
    {
      key: "dress",
      type: "option",
      text: "變更服裝",
      active: false,
      onClick: () => {
        setCurrMessage("咦？前輩幫我挑衣服嗎？");
        setExpression("shock");
        handleScheduleMenu();
      },
    },
    {
      type: "back",
      onClick: handleCloseDressMenu,
    },
  ]);
}

function handleScheduleMenu() {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;
  const currSprite = currDressOverwrite
    ? getSpriteById(currDressOverwrite)
    : null;

  setOptions([
    {
      key: "auto-dress",
      type: "option",
      text: "自動",
      active: currDressOverwrite === null,
      onClick: () => {
        setDressOverwrite(null);
        setExpression("default");
        setCurrMessage("讓我自己換衣服吧~");
        handleScheduleMenu();
      },
    },
    ...listScheduleTagIds().map((scheduleId) => {
      return {
        key: `schedule-${scheduleId}`,
        type: "option",
        text: getScheduleTagName(scheduleId),
        active: currSprite?.schedule.includes(scheduleId) || false,
        onClick: () => handleSelectSchedule(scheduleId),
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function handleSelectSchedule(scheduleId: number) {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;

  const dressOfSchedule = getSpritesByScheduleTag(scheduleId);

  if (dressOfSchedule.length <= 7) {
    setOptions([
      ...dressOfSchedule.map((sprite) => {
        return {
          key: `sprite-${sprite.id}`,
          type: "option",
          text: sprite.name,
          active: currDressOverwrite === sprite.id,
          onClick: () => {
            handleSelectDress(sprite.id);
            handleSelectSchedule(scheduleId);
          },
        } as ChatOption;
      }),
      {
        type: "back",
        onClick: handleScheduleMenu,
      },
    ]);
  } else {
    const tempIds = new Set<number>();
    dressOfSchedule.forEach((sprite) => {
      sprite.temperature.forEach((id) => tempIds.add(id));
    });
    setOptions([
      ...Array.from(tempIds).map((tempId) => {
        const currSprite = currDressOverwrite
          ? getSpriteById(currDressOverwrite)
          : null;
        return {
          key: `temp-${scheduleId}-${tempId}`,
          type: "option",
          text: getTemperatureName(tempId),
          active: currSprite?.temperature.includes(tempId) || false,
          onClick: () => handleSelectTemperature(scheduleId, tempId),
        } as ChatOption;
      }),
      {
        type: "back",
        onClick: handleScheduleMenu,
      },
    ]);
  }
}

function handleSelectTemperature(scheduleId: number, tempId: number) {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;

  const dressOfTemperature = getSpritesByScheduleAndTemp(scheduleId, tempId);

  setOptions([
    ...dressOfTemperature.map((sprite) => {
      return {
        key: `sprite-${sprite.id}`,
        type: "option",
        text: sprite.name,
        active: currDressOverwrite === sprite.id,
        onClick: () => {
          handleSelectDress(sprite.id);
          handleSelectTemperature(scheduleId, tempId);
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: () => handleSelectSchedule(scheduleId),
    },
  ]);
}

function handleSelectDress(id: number) {
  setDressOverwrite(id);
  setExpression("glad");
  setCurrMessage("今天穿這件嗎？好開心~");
}

function handleCloseDressMenu() {
  setConfigMode(null);
  setOptions([]);
  setCurrMessage("");
  setExpression("default");
}

function handleExpressionMenu() {
  const currExpressionOverwrite = useChatStore.getState().expressionOverwrite;

  setCurrMessage("今天心情如何？");
  setExpression("default");
  setOptions([
    {
      key: "auto-expression",
      type: "option",
      text: "自動",
      active: currExpressionOverwrite === null,
      onClick: () => {
        setExpressionOverwrite(null);
        setCurrMessage("嘻嘻~");
      },
    },
    {
      key: "glad",
      type: "option",
      text: "開心",
      active: currExpressionOverwrite === "glad",
      onClick: () => {
        setExpressionOverwrite("glad");
        setCurrMessage("哇啊~");
      },
    },
    {
      key: "sad",
      type: "option",
      text: "難過",
      active: currExpressionOverwrite === "sad",
      onClick: () => {
        setExpressionOverwrite("sad");
        setCurrMessage("嗚嗚...");
      },
    },
    {
      key: "angry",
      type: "option",
      text: "生氣",
      active: currExpressionOverwrite === "angry",
      onClick: () => {
        setExpressionOverwrite("angry");
        setCurrMessage("喂！！");
      },
    },
    {
      key: "shock",
      type: "option",
      text: "驚訝",
      active: currExpressionOverwrite === "shock",
      onClick: () => {
        setExpressionOverwrite("shock");
        setCurrMessage("嗚誒！？");
      },
    },
    {
      key: "default",
      type: "option",
      text: "預設",
      active: currExpressionOverwrite === "default",
      onClick: () => {
        setExpressionOverwrite("default");
        setCurrMessage("嗨~");
      },
    },
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/utils/configHandlers/handleDressMenu.ts
git commit -m "refactor: migrate handleDressMenu to ID-based sprite lookups"
```

---

### Task 5: Migrate handleBackgroundMenu.tsx

**Files:**
- Modify: `src/utils/configHandlers/handleBackgroundMenu.tsx`

- [ ] **Step 1: Replace the full file content**

Replace the entire content of `src/utils/configHandlers/handleBackgroundMenu.tsx`:

```tsx
import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";
import useMapStore from "@/store/useMapStore";
import { ChatOption } from "@/store/types";
import {
  getBackgroundById,
  getBackgroundsByLocationId,
  getLocationByName,
  getLocationChildren,
  getLocationNameById,
} from "@/utils/dataHelpers";

const { setCurrMessage, setExpression, setOptions } = useChatStore.getState();

const { setBackgroundOverwrite } = useScenarioStore.getState();

const { setConfigMode } = useLayoutStore.getState();

const { setMarkers, fitBounds, setLoading } = useMapStore.getState();

export default function handleBackgroundMenu() {
  const currBackgroundOverwrite =
    useScenarioStore.getState().backgroundOverwrite;

  setConfigMode("background");
  setCurrMessage("前輩要帶我去哪裡~");
  setExpression("default");
  setOptions([
    {
      key: "background-auto",
      type: "option",
      text: "自動",
      active: currBackgroundOverwrite === null,
      onClick: () => {
        setBackgroundOverwrite(null);
        setCurrMessage("今天換你跟我走！");
      },
    },
    {
      key: "background-select",
      type: "option",
      text: "選擇地點",
      active: currBackgroundOverwrite !== null,
      onClick: () => loadMarkerFromLocation(""),
    },
    {
      type: "back",
      onClick: handleCloseBackgroundMenu,
    },
  ]);
}

function handleCloseBackgroundMenu() {
  setConfigMode(null);
  setOptions([]);
  setCurrMessage("");
  setExpression("default");
}

function getCurrentBackgroundLocationName(): string | null {
  const { backgroundOverwrite, currBackground } = useScenarioStore.getState();
  const bgId = backgroundOverwrite ?? currBackground;
  if (bgId === null) return null;
  const bg = getBackgroundById(bgId);
  if (!bg) return null;
  return getLocationNameById(bg.location);
}

export function loadMarkerFromLocation(locationPath: string) {
  const currentLocationName = getCurrentBackgroundLocationName();

  const backOption = {
    type: "back",
    onClick: () => {
      const pathParts = locationPath.split("/");
      if (pathParts.length === 1) {
        if (locationPath === "") {
          handleCloseBackgroundMenu();
        } else {
          loadMarkerFromLocation("");
        }
      } else {
        loadMarkerFromLocation(pathParts.slice(0, -1).join("/"));
      }
    },
  } as ChatOption;

  if (locationPath === "") {
    setOptions([backOption]);
    const rootLocations = getLocationChildren("");
    setMarkers(
      rootLocations.map((loc) => ({
        name: loc.name,
        isHere: currentLocationName?.startsWith(loc.name) || false,
        isInit: false,
        lat: parseFloat(loc.lat),
        lng: parseFloat(loc.lng),
      })),
    );
    fitBounds();
  } else {
    const childLocations = getLocationChildren(locationPath);
    if (childLocations.length === 0) {
      // Leaf location — show backgrounds at this location
      setLoading(true);
      const targetLocation = getLocationByName(locationPath);
      const backgrounds = getBackgroundsByLocationId(targetLocation.id);
      setOptions([
        ...backgrounds.map(
          (bg) =>
            ({
              key: `bg-${bg.id}`,
              type: "option",
              text: bg.name,
              active:
                bg.id === useScenarioStore.getState().backgroundOverwrite,
              onClick: () => {
                setBackgroundOverwrite(bg.id);
                handleCloseBackgroundMenu();
              },
            }) as ChatOption,
        ),
        backOption,
      ]);
    } else {
      setLoading(false);
      setOptions([backOption]);
      setMarkers(
        childLocations.map((loc) => ({
          name: loc.name,
          isHere: currentLocationName?.startsWith(loc.name) || false,
          isInit: false,
          lat: parseFloat(loc.lat),
          lng: parseFloat(loc.lng),
        })),
      );
      fitBounds();
    }
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/utils/configHandlers/handleBackgroundMenu.tsx
git commit -m "refactor: migrate handleBackgroundMenu to ID-based lookups"
```

---

### Task 6: Migrate Map.tsx

**Files:**
- Modify: `src/components/map/Map.tsx`

- [ ] **Step 1: Replace the full file content**

Replace the entire content of `src/components/map/Map.tsx`:

```tsx
/* eslint-disable react-hooks/exhaustive-deps */
import useLayoutStore from "@/store/useLayoutStore";
import { Box, Stack } from "@mui/material";
import { MapContainer, TileLayer } from "react-leaflet";
import useScenarioStore from "@/store/useScenarioStore";
import useMapStore from "@/store/useMapStore";
import { useEffect } from "react";
import MapViewController from "./ViewController";
import { getBackgroundById, getLocationById, getLocationNameById } from "@/utils/dataHelpers";

const Map: React.FC = () => {
  const { configMode } = useLayoutStore();
  const { currBackground, backgroundOverwrite } = useScenarioStore();

  const { loading, setMarkers, fitBounds, setLoading } = useMapStore();

  const animationStart = configMode === "background";

  const bgId = backgroundOverwrite ?? currBackground;
  const backgroundData = bgId ? getBackgroundById(bgId) : null;

  useEffect(() => {
    if (configMode === null && backgroundData) {
      setTimeout(() => {
        const location = getLocationById(backgroundData.location);
        const locationCoords: [number, number] = [
          parseFloat(location.lat),
          parseFloat(location.lng),
        ];
        setMarkers([
          {
            name: getLocationNameById(backgroundData.location),
            isHere: true,
            isInit: true,
            lat: locationCoords[0],
            lng: locationCoords[1],
          },
        ]);
        setLoading(false);
        fitBounds();
      }, 1000);
    }
  }, [configMode]);

  return (
    <Box
      width={"100%"}
      height={"100%"}
      sx={{
        scale: animationStart ? 1 : 3,
        transition: "scale 0.5s",
      }}
      position={"relative"}
    >
      <MapContainer
        zoomControl={false}
        scrollWheelZoom={false}
        dragging={false}
        style={{
          height: "100%",
          width: "100%",
        }}
        attributionControl={false}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png" />
        <MapViewController />
      </MapContainer>
      {loading && (
        <Stack
          position={"absolute"}
          top={0}
          left={0}
          width={"100%"}
          height={"100%"}
          justifyContent={"center"}
          alignItems={"center"}
          zIndex={500}
          sx={{
            backdropFilter: "blur(10px)",
          }}
        ></Stack>
      )}
    </Box>
  );
};

export default Map;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/map/Map.tsx
git commit -m "refactor: migrate Map.tsx to ID-based lookups"
```

---

### Task 7: Migrate Background.tsx

**Files:**
- Modify: `src/components/livelyContent/Background.tsx`

- [ ] **Step 1: Replace the full file content**

Replace the entire content of `src/components/livelyContent/Background.tsx`:

```tsx
/* eslint-disable react-hooks/exhaustive-deps */
import useLayoutStore from "@/store/useLayoutStore";
import { BACKGROUND_URL, FALLBACK_BACKGROUND } from "@/utils/constants";
import { Box } from "@mui/material";
import ImageWithFallback from "./ImageWithFallback";
import useScenarioStore from "@/store/useScenarioStore";
import { useEffect, useState } from "react";
import useChatStore from "@/store/useChatStore";
import { getBackgroundById, getLocationNameById } from "@/utils/dataHelpers";

const Background: React.FC = () => {
  const [hide, setHide] = useState(false);
  const [animationStart, setAnimationStart] = useState(false);

  const { actionHeight, configMode, setLoading, loading } = useLayoutStore();
  const { currBackground, backgroundOverwrite } = useScenarioStore();
  const { setCurrMessage } = useChatStore();

  const displayBackgroundId = backgroundOverwrite ?? currBackground;
  const backgroundItem = displayBackgroundId
    ? getBackgroundById(displayBackgroundId)
    : null;

  const bGSrc = backgroundItem
    ? `${BACKGROUND_URL}/${backgroundItem.file_name}`
    : FALLBACK_BACKGROUND;

  useEffect(() => {
    if (configMode === "background") {
      setAnimationStart(true);
      setTimeout(() => {
        setHide(true);
      }, 500);
    } else {
      setHide(false);
      setTimeout(() => {
        setAnimationStart(false);
      }, 10);
    }
  }, [configMode]);

  useEffect(() => {
    if (configMode === null && backgroundItem) {
      if (loading.background) {
        const locationName = getLocationNameById(backgroundItem.location);
        setCurrMessage(`前往${locationName}中~`);
      } else {
        setCurrMessage("");
      }
    }
  }, [loading.background, configMode, displayBackgroundId]);

  return (
    <Box
      height={`calc((100vh - ${actionHeight}px) * 1.2)`}
      width={`140vw`}
      sx={{
        opacity: animationStart ? 0 : 1,
        scale: animationStart ? 0.5 : 1,
        display: hide ? "none" : "block",
        transition: "opacity 0.5s, scale 0.5s",
      }}
    >
      <ImageWithFallback
        src={bGSrc}
        alt="background"
        width={"100%"}
        height={"100%"}
        onLoading={(loading) => {
          setLoading({ background: loading });
        }}
      />
    </Box>
  );
};

export default Background;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/livelyContent/Background.tsx
git commit -m "refactor: migrate Background.tsx to ID-based lookups"
```

---

### Task 8: Final verification and cleanup

**Files:**
- Verify: all modified files

- [ ] **Step 1: Run full build**

```bash
npm run build
```

Expected: Clean build with no TypeScript errors.

- [ ] **Step 2: Run lint**

```bash
npm run lint
```

Expected: No new lint errors. Fix any that appear.

- [ ] **Step 3: Verify no remaining references to old patterns**

Search for any remaining usage of the old string-based patterns:

```bash
# Should return no results in src/ (only docs):
grep -rn "SPRITE_SCHEDULE_MAP\|SPRITE_TEMPERATURE_MAP" src/
grep -rn "\.season" src/store/ src/components/
grep -rn "from.*i18n" src/
```

- [ ] **Step 4: Final commit if any fixes were needed**

```bash
git add -A
git commit -m "fix: resolve build/lint issues from schema migration"
```
