import { RouteMonitor } from "@physicalguard/runtime";

export function run({ xM, yM, lengthM }) {
  const monitor = new RouteMonitor();
  monitor.setRoute(
    [
      { x: 0, y: 0 },
      { x: lengthM, y: 0 },
    ],
    1,
  );
  const result = monitor.measure({ x: xM, y: yM }, 1);
  return { offsetM: result.offsetM, state: result.state };
}
