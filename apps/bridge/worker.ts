import { mujoco } from "@physicalguard/adapter-simulation";
self.onmessage = async (event) => {
  if (event.data !== "start") return;
  try {
    const { engine, trace } = await mujoco.run({ scene: "stop-contact", ticks: 100, stepMs: 20 });
    self.postMessage(
      engine +
        " · " +
        trace.length +
        " samples · " +
        (trace.some((s) => s.contact) ? "contact detected" : "no contact") +
        " · separate test scene",
    );
  } catch (err) {
    console.error(err);
    self.postMessage("Physics check unavailable");
  }
};
