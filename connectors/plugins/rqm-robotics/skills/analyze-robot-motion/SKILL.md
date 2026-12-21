---
name: analyze-robot-motion
description: Analyze spatial harmonics, 3D vibration, mechanical condition trends, wrist oscillations and tracking errors, inspect singularities and workspace geometry, simulate rotation paths or validate a Panda scene without a paid job.
---

Use the host’s RQM connection for hosted tools, including free examples. If sign-in is required, guide the user to Connect, then Google sign-in or Create free RQM account. For email registration, verify the address, return to the same window, select I verified my email and review the connection. Never request passwords, verification links or tokens in chat. Resume the requested free tool after connection. Do not check balances, enroll projects or start purchases for onboarding. Sign-in never authorizes a paid action.

## Analyze motion and geometry

Free CPU analyses need no credits, ROS or hardware. Use one common frame, metres, radians for joints, seconds and scalar-first unit quaternions. Report degrees where indicated. Avoid universal thresholds. Treat harmonic rankings and smoothing as experiments. Report ties and tradeoffs.

Each analysis takes either `data` or `example: true`. Use an example only when the user wants a demonstration. Label it synthetic. For a real task, collect missing fields, units, timestamps, frame directions and quaternion order. Never mix example values with supplied measurements. Send only required data. Do not request credentials or unrelated logs.

- `analyze_robot_trajectory` takes a frame and 3 to 512 observed samples with time_s and position_m. Planned samples are optional and must have exactly matching timestamps. Use unit quaternion_wxyz on every pose or omit it everywhere. Explain RMS and peak distance, the peak time and the dominant spectral component when available. A spectrum requires at least 16 uniformly spaced samples. A peak may reflect intentional movement.
- When trajectory orientations are present explain angular speed, optional geodesic deviation and trailing eight-sample energy separately from Cartesian frequencies.
- analyze_robot_singularities takes 1–128 panda_joints_rad rows of seven angles or a frame, length_m, jacobians (6 by N, linear then angular per radian, 1–12 columns) and optional matching orientations_wxyz. Compare the same scaling only.
- compare_rotation_interpolation and plan_orientation_path use 2–9 waypoints_wxyz, optional steps_per_segment (2–16) and heat (0–0.2). Describe fixed-waypoint SLERP, NLERP, SQUAD and harmonic paths. Planning is orientation simulation only.
- analyze_workspace_geometry requires frame, cell_m and 1–256 poses. Compare cells with similar counts. Singletons have no diversity estimate.

## Spatial harmonics and condition monitoring

Use analyze_spatial_harmonics for 3D displacement vibration, tracking error geometry, rotational oscillations or condition trends. It is a free read-only analysis. For a requested demonstration use example=true alone. For measurements include `frame` and `observed` inside `data`. Supply `observed` as 16–512 uniformly spaced samples with time_s and either position_m as XYZ, quaternion_wxyz, or both. Keep the same channels on every pose in a right-handed frame. Do not silently interpolate, truncate or convert acceleration to displacement.

Add `planned` inside `data` with matching timestamps for observed minus planned error. Without a plan, describe motion, never tracking accuracy. Rotation uses the principal log of planned inverse times observed or the first observed orientation as reference. Report degrees in the stated tool frame. Near half turns or a discontinuous log can suppress rotation results.

For repeated runs put the latest recording at the top level of data and 1–5 earlier records in the `history` array inside `data`, oldest first. Each earlier record includes frame, observed and any planned samples. Match frame, count, sample rate, channels and plan. Unplanned rotations need the same initial orientation. Verify comparable speed, load and mounting with the user before interpreting changes. State baseline and latest AC RMS, baseline-frequency amplitude change and peak shifts when available. A null comparison is unavailable. This tool keeps no history and starts no recorder.

Use mean removal by default. Set `preprocessing` inside `data` to `"linear"` only to inspect oscillations about a fitted trend. Removing slope can reverse partial turns. Distinguish the `directed_normal` field of `path` from each frequency's ellipse normal. Explain the minor-to-major axis ratio, semiaxes and right-hand circulation. Respect withheld directions. A frequency peak may be intentional, aliased or affected by drift. Never infer a fault or authorize movement from these measurements.

## Free Panda examples and input validation

Use `explore_panda_workcell` only for a requested 3D workcell or Panda example. Choose reach, obstacle or constrained. Use `inspect_panda_trajectory` for a sample at a time in seconds. These are fixed CPU examples with a 61-sphere model. For an explicit Panda input check, use `validate_motion_request` and stop after reporting field corrections. Do not call account or cloud tools for free analysis.

Report experimental methods separately from conventional comparisons. A simulated path never grants motion authority. Use a text summary if a card is delayed. Tie the next experiment to a measured change in mobility, rotation or tracking error.

## Native results

The interactive viewer loads separately from the tool summary. Report the measurements directly. Do not infer viewer availability from the text response, missing chart metadata or an earlier input error. Avoid duplicate charts unless requested. If the user reports a missing viewer, provide a text fallback. A sensor dashboard version identifies the viewer component only.
