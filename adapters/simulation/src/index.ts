import load from "@mujoco/mujoco";
import type { Simulator, Sample } from "@physicalguard/simulation";
let engine: ReturnType<typeof load> | undefined;
export const mujoco: Simulator = {
  async run(input) {
    if (
      !Number.isInteger(input.ticks) ||
      input.ticks < 0 ||
      input.ticks > 500 ||
      input.stepMs !== 20 ||
      !["free-slide", "stop-contact"].includes(input.scene)
    )
      throw RangeError("Invalid probe");
    const stop =
      input.scene === "stop-contact"
        ? '<geom type="box" pos=".6 0 0" size=".05 .2 .2" solref=".005 2"/>'
        : "";
    engine ??= load();
    const mj = await engine;
    const model = mj.MjModel.from_xml_string(
      '<mujoco><option timestep=".002" gravity="0 0 0"/><worldbody>' +
        stop +
        '<body><joint type="slide" axis="1 0 0"/><geom type="sphere" size=".05" mass="1" solref=".005 2"/></body></worldbody></mujoco>',
    );
    try {
      const d = new mj.MjData(model);
      try {
        d.qvel[0] = 0.5;
        const trace: Sample[] = [{ timeMs: 0, xM: 0, contact: false }];
        for (let tick = 1; tick <= input.ticks; tick++) {
          let contact = false;
          for (let step = 0; step < 10; step++) {
            mj.mj_step(model, d);
            contact ||= d.ncon > 0;
          }
          trace.push({ timeMs: Math.round(d.time * 1000), xM: Number(d.qpos[0]), contact });
        }
        return { trace, engine: `MuJoCo ${mj.mj_versionString()}` };
      } finally {
        d.delete();
      }
    } finally {
      model.delete();
    }
  },
};
