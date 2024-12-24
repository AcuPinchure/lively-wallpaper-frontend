import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";
import useMapStore from "@/store/useMapStore";
import { BACKGROUND_DATA, LOCATION_DATA } from "../backgroundData";
import { ChatOption } from "@/store/types";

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

export function loadMarkerFromLocation(location: string) {
  const currBackgroundOverwrite =
    useScenarioStore.getState().backgroundOverwrite;

  const currBackground = useScenarioStore.getState().currBackground;

  const backOption = {
    type: "back",
    onClick: () => {
      const locationSplit = location.split("/");
      if (locationSplit.length === 1) {
        if (location === "") {
          handleCloseBackgroundMenu();
        } else {
          loadMarkerFromLocation("");
        }
      } else {
        loadMarkerFromLocation(locationSplit.slice(0, -1).join("/"));
      }
    },
  } as ChatOption;
  if (location === "") {
    setOptions([backOption]);
    const rootLocations = Object.keys(LOCATION_DATA).filter(
      (loc) => loc.split("/").length === 1
    );
    setMarkers(
      rootLocations.map((loc) => {
        const locationData = LOCATION_DATA[loc as keyof typeof LOCATION_DATA];
        return {
          name: loc,
          isHere:
            BACKGROUND_DATA[
              currBackgroundOverwrite || currBackground || ""
            ]?.location.startsWith(loc) || false,
          isInit: false,
          lat: parseFloat(locationData.lat),
          lng: parseFloat(locationData.lng),
        };
      })
    );
    fitBounds();
  } else {
    const locationSplit = location.split("/");
    const childLocations = Object.keys(LOCATION_DATA).filter(
      (loc) =>
        loc.startsWith(location) &&
        loc.split("/").length === locationSplit.length + 1
    );
    if (childLocations.length === 0) {
      setLoading(true);
      const backgroundsOfLocation = Object.values(BACKGROUND_DATA).filter(
        (data) => data.location === location
      );
      setOptions([
        ...backgroundsOfLocation.map(
          (background) =>
            ({
              key: background.file_name,
              type: "option",
              text: background.name,
              active: background.file_name === currBackgroundOverwrite,
              onClick: () => {
                setBackgroundOverwrite(background.file_name);
                handleCloseBackgroundMenu();
              },
            } as ChatOption)
        ),
        backOption,
      ]);
    } else {
      setLoading(false);
      setOptions([backOption]);
      const newMarkers = childLocations.map((loc) => {
        const locationData = LOCATION_DATA[loc as keyof typeof LOCATION_DATA];
        return {
          name: loc,
          isHere:
            BACKGROUND_DATA[
              currBackgroundOverwrite || currBackground || ""
            ]?.location.startsWith(loc) || false,
          isInit: false,
          lat: parseFloat(locationData.lat),
          lng: parseFloat(locationData.lng),
        };
      });
      setMarkers(newMarkers);
      fitBounds();
    }
  }
}
