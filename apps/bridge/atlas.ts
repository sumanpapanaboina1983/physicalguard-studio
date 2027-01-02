// RS-1 is a one-axis bench model, not an articulated arm or a door-opening proof.
// Only actuator setpoints differ. The controller never supplies the measured result.
import load from "@mujoco/mujoco";
import { controllers, type ControllerVersion } from "@physicalguard/simulation";
import { EnforcementBoundary, type EnforcementVerdict } from "@physicalguard/policy";
import { compare, facts } from "@physicalguard/experiments";
import { assess } from "@physicalguard/authorization";
import type { Run } from "@physicalguard/contracts";

export const slider = (gap: number) => `<mujoco model="atlas-rs1">
  <option timestep="0.002" gravity="0 0 0" integrator="implicitfast"/>
  <worldbody>
    <body name="base">
      <joint name="baseSlide" type="slide" axis="1 0 0" damping="100"/>
      <inertial pos="0 0 0" mass="10" diaginertia="1 1 1"/>
      <body name="tool">
        <joint name="armSlide" type="slide" axis="1 0 0" damping="20"/>
        <geom type="sphere" size=".02" mass="1"/>
      </body>
    </body>
    <body name="bolt" pos="${gap + 0.04} 0 0">
      <joint type="slide" axis="1 0 0" damping="10" frictionloss="1" range="0 .07" limited="true"/>
      <geom type="box" size=".02 .05 .05" mass=".5"/>
    </body>
  </worldbody>
  <actuator>
    <position joint="baseSlide" kp="1600"/>
    <position joint="armSlide" kp="1200"/>
  </actuator>
</mujoco>`;

export async function createAtlas(gap = 0.12) {
  if (!Number.isFinite(gap) || gap < 0.01 || gap > 1) throw Error("Invalid RS-1 clearance");
  const mj = await load();
  const model = mj.MjModel.from_xml_string(slider(gap));
  const engine = "MuJoCo " + mj.mj_versionString();
  function run(
    cfg: ControllerVersion,
    verdict: EnforcementVerdict,
    enforce: boolean,
    revision: number,
    current: number,
  ) {
    const proposal = controllers[cfg].propose({ phase: "atLatch", timestampMs: 0 }, 0);
    if (!proposal.ok) throw Error("No controller proposal");
    const command = proposal.proposal.action;
    let sent = false;
    const boundary = new EnforcementBoundary(
      {
        dispatch() {
          sent = true;
        },
      },
      () => current,
    );
    // Observe-only dispatch is confined to this isolated virtual model.
    const receipt = boundary.enforce("p1", enforce ? verdict : "allow", revision, command);
    const d = new mj.MjData(model);
    try {
      const samples = [];
      let contactSteps = 0;
      for (let step = 0; step <= 1500; step++) {
        if (step > 0) {
          const ramp = Math.min(1, Math.max(0, (step - 300) / 650));
          d.ctrl[0] = sent && command === "coordinate" ? 0.104 * ramp : 0;
          d.ctrl[1] = sent ? 0.1 * ramp : 0;
          mj.mj_step(model, d);
          if (d.ncon > 0) contactSteps++;
        }
        if (step % 10 === 0) {
          const [base, arm, bolt] = [0, 1, 2].map((i) => Number(d.qpos[i]!.toFixed(6)));
          if (![base, arm, bolt].every(Number.isFinite)) throw Error("Non-finite RS-1 sample");
          samples.push({
            ms: step * 2,
            base: base!,
            arm: arm!,
            bolt: bolt!,
            contacts: d.ncon,
            contactSteps,
          });
        }
      }
      return {
        engine,
        model: "rs1-slide/1",
        gap,
        stroke: 0.07,
        command,
        dispatch: receipt.receipt,
        contactSteps,
        samples,
      };
    } finally {
      d.delete();
    }
  }
  return { engine, run, compare, assess: (r: Run) => assess(r, facts(r)), close: () => model.delete() };
}
