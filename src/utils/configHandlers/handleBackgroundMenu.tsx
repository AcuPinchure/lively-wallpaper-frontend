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
