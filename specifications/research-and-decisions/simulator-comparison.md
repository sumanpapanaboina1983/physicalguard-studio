# Simulator Comparison

Treat this as an engineering decision aid dated 2026-12-25. No engine has been installed or benchmarked here.

| Candidate | Fit | What can disqualify it |
|---|---|---|
| [MuJoCo](https://mujoco.readthedocs.io/en/stable/programming/) via browser-capable bindings | First spike for manipulation/contact behavior | WASM loading, model licensing, unstable latch contact or browser resource budget |
| [Rapier JS](https://rapier.rs/docs/user_guides/javascript/getting_started_js/) | Simpler rigid-body fallback for a constrained warehouse | Cannot represent the required interaction adequately, or unacceptable determinism |
| [Gazebo and ROS 2](https://gazebosim.org/docs/all/ros2_integration/) | Later adapter for an existing robotics environment | External processes and bridge deployment add public-demo dependencies |
| Existing synthetic trace and plan | Fast UX regression fixture | Cannot prove physical behavior or independent physics |

Use a common scene and outcome criteria. Do not decide from visual quality alone. The existing Three.js library draws a scene. It does not validate contact dynamics.
