import { useEffect } from "react";
import useScenarioStore from "@/store/useScenarioStore";
import { decideSpriteAndBackground } from "@/utils/scheduler";

const UPDATE_INTERVAL_MS = 60 * 1000;

const Scheduler: React.FC = () => {
  const schedule = useScenarioStore((s) => s.schedule);
  const currMonth = useScenarioStore((s) => s.currMonth);
  const temperature = useScenarioStore((s) => s.temperature);
  const weather = useScenarioStore((s) => s.weather);
  const sun = useScenarioStore((s) => s.sun);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      useScenarioStore.getState().updateScenario();
      timeoutId = setTimeout(tick, UPDATE_INTERVAL_MS);
    };

    tick();

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    decideSpriteAndBackground(schedule, currMonth, temperature, weather, sun);
  }, [schedule, currMonth, temperature, weather, sun]);

  return null;
};

export default Scheduler;
