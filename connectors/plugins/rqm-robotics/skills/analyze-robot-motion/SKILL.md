---
name: analyze-robot-motion
description: Compare planned and observed trajectories, inspect singularities and workspace geometry, simulate rotation paths or validate a Panda scene without a paid job.
---

## Analyze motion and geometry

Free CPU analyses need no account, credits, ROS or hardware. Use one common frame, metres, radians for joints, seconds and scalar-first unit quaternions. Report degrees where indicated. Avoid universal thresholds. Treat harmonic rankings and smoothing as experiments. Report ties and tradeoffs.

Each analysis takes either `data` or `example: true`. Use an example only when the user wants a demonstration. Label it synthetic. For a real task, collect missing fields, units, timestamps, frame directions and quaternion order. Never mix example values with supplied measurements. Send only required data. Do not request credentials or unrelated logs.

- `analyze_robot_trajectory` takes a frame and 3 to 512 observed samples with time_s and position_m. Planned samples are optional and must have exactly matching timestamps. Use unit quaternion_wxyz on every pose or omit it everywhere. Explain RMS and peak distance, the peak time and the dominant spectral component when available. A spectrum requires at least 16 uniformly spaced samples. A peak may reflect intentional movement.
- When trajectory orientations are present explain angular speed, optional geodesic deviation and trailing eight-sample energy separately from Cartesian frequencies.
- analyze_robot_singularities takes 1–128 panda_joints_rad rows of seven angles or a frame, length_m, jacobians (6 by N, linear then angular per radian, 1–12 columns) and optional matching orientations_wxyz. Compare the same scaling only.
- compare_rotation_interpolation and plan_orientation_path use 2–9 waypoints_wxyz, optional steps_per_segment (2–16) and heat (0–0.2). Describe fixed-waypoint SLERP, NLERP, SQUAD and harmonic paths. Planning is orientation simulation only.
- analyze_workspace_geometry requires frame, cell_m and 1–256 poses. Compare cells with similar counts. Singletons have no diversity estimate.

## Free Panda examples and input validation

Use `explore_panda_workcell` only for a requested 3D workcell or Panda example. Choose reach, obstacle or constrained. Use `inspect_panda_trajectory` for a sample at a time in seconds. These are fixed CPU examples with a 61-sphere model. For an explicit Panda input check, use `validate_motion_request` and stop after reporting field corrections. Do not call account or cloud tools for free analysis.

Report experimental methods separately from conventional comparisons. A simulated path never grants motion authority. Use a text summary if a card is delayed. Tie the next experiment to a measured change in mobility, rotation or tracking error.

## Native results

The interactive viewer loads separately from the tool summary. Report the measurements directly. Do not infer viewer availability from the text response, missing chart metadata or an earlier input error. Avoid duplicate charts unless requested. If the user reports a missing viewer, provide a text fallback. A sensor dashboard version identifies the viewer component only.
