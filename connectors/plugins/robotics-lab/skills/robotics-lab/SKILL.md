---
name: robotics-lab
description: Use computational robotics to check rotation coverage, coordinate frames, wrist-camera calibration and recorded paths. Includes QSG spectral analysis, optional Panda examples and original job recovery.
---

# Robotics Lab

Use the Robotics Lab tools for recorded motion, poses, camera calibration and optional Panda examples. Start from the engineering question. For an open-ended introduction, offer trajectory comparison, orientation coverage, frame composition and wrist-camera calibration. Any robot or simulator may supply the numerical observations. Do not require a particular arm, ROS installation, account, credits or planner for these four analyses.

Use the plugin’s `robotics-lab` connection at `https://jobs.rqmtechnologies.com/mcp/plugins/robotics-lab`. Check available tool names before reporting a result. If Claude only exposes the older catalog, explain that the computational tools require the updated connection. Never substitute a paid catalog operation. For a job from that catalog, use its original connection and existing recovery identifiers. Never replay it on this endpoint.

## Free numerical analysis

Each analysis takes either `data` or `example: true`. Use an example only when the user wants a demonstration. Label it synthetic. For a real task, collect missing fields, units, timestamps, frame directions and quaternion order. Never mix example values with supplied measurements. Send only required data. Do not request credentials or unrelated logs.

- `analyze_robot_trajectory` takes a frame and 3 to 512 observed samples with time_s and position_m. Planned samples are optional and must have exactly matching timestamps. Use unit quaternion_wxyz on every pose or omit it everywhere. Explain RMS and peak distance, the peak time and the dominant spectral component when available. A spectrum requires at least 16 uniformly spaced samples. A peak may reflect intentional movement.
- `analyze_orientation_coverage` takes 2 to 256 unit orientations_wxyz and up to 16 optional candidate_orientations_wxyz in a common frame. Explain that opposite quaternion signs represent the same physical rotation. QSG degree 2 and 4 energies describe concentration at two angular scales. Compare those with axis excitation. Rank only supplied candidates by the conventional weakest eigenvalue. A higher score cannot establish reachable, safe or more accurate poses.
- `check_frame_chain` accepts data.chain with 1 to 32 ordered links. Each link contains parent, child and transform. Put position_m and quaternion_wxyz inside transform. A_T_B transforms points from B into A. Optionally supply a direct reference between the same endpoints. Report the composed position and rotation, and closure errors if provided.
- `evaluate_hand_eye_calibration` checks an existing tool_T_camera for a fixed target. Supply at least three reference_pairs and one independent held_out_pairs entry. Each pair contains base_T_tool and camera_T_target. Confirm that held-out observations were excluded from fitting. Compare both residual sets and reference orientation coverage. This does not solve for a new transform or measure absolute accuracy.

For example, the following input composes two measured identity rotations and gives the camera origin [0.1, 0.2, 0] m. Use it only when these are the requested values or the user asks for an example.

```json
{"data":{"chain":[{"parent":"base","child":"tool","transform":{"position_m":[0.1,0,0],"quaternion_wxyz":[1,0,0,0]}},{"parent":"tool","child":"camera","transform":{"position_m":[0,0.2,0],"quaternion_wxyz":[1,0,0,0]}}]}}
```

All poses contain position_m in metres and quaternion_wxyz in scalar-first order. The analysis tools and Panda replay return an MCP App view for compatible Claude clients. If the client only displays text, report the tool’s actual values, units, input source and limits. Do not claim to see a rendered view. Summarize the returned measurements briefly. Avoid duplicating the chart or claiming the viewer is absent based on the text result alone. If the user reports a display problem, use the text measurements. Report limitations. Avoid unsupported claims about QSG superiority, physical safety, controller instability or direct hardware operation.

## Optional Franka Panda demonstration and account support

Use `explore_panda_workcell` only for a requested 3D workcell or Panda example. Choose reach, obstacle or constrained. Use `inspect_panda_trajectory` for a sample at a time in seconds. These are fixed CPU examples with a 61-sphere model. For an explicit Panda input check, use `validate_motion_request` and stop after reporting field corrections. Do not call account or cloud tools for free analysis.

Do not recommend paid planning while runtime availability is unverified. Keep recovery available for existing jobs. For an explicit account request, use the workflow below. A request to validate inputs ends after the check.

1. Read `get_robotics_lab_capability` when the scope is unclear. Collect the user's actual seven starting joint angles in radians, target position in metres, normalized quaternion in wxyz order and any cuboid obstacles in the base frame. Maximum 32 cuboids. Use the curated robot profile default. Do not invent the robot state or scene.
2. Use only the user's selected Robotics Lab connection. If selection is ambiguous, ask before private reads. `get_account_balance` reads the existing RQM wallet; balance is not permission to spend. Funding, subscriptions and owner policy changes occur outside this connector.
3. Call `quote_cloud_motion` for the complete request. Present the exact maximum USD and expiry. Discovery and quotes are not GPU evidence. Preserve the exact request, quote and one stable idempotency key throughout consent, submission and recovery.
4. Call `get_cloud_motion_approval` and give the human the returned RQM account review link. The human signs in and approves the exact request and maximum price there. Chat messages and model flags do not create consent. Do not expose or ask the human to copy a consent credential. The server retrieves the stored bound receipt on submission.
5. Submit once with `submit_cloud_motion` using the same request, quote and key after account-page confirmation. Existing funds, saved owner policy and real runtime readiness are required. Report service and pricing errors faithfully; do not fabricate defaults or select another payment rail.
6. On a timeout or uncertain acceptance, use `recover_cloud_reservation` with the original quote/request/key. If a reservation is known, use `resolve_cloud_motion` as directed by the returned state. Missing or unknown state is not proof that the original request cannot commit. Never switch keys or silently submit again to escape uncertainty.
7. Read `get_cloud_motion_status`, `get_cloud_motion_result`, `get_cloud_motion_artifact` and `get_cloud_motion_receipt` for the original job. A wallet hold is not settlement. Only verified runtime/GPU evidence establishes GPU execution. A fixture, tool label, quote or successful transport does not.
8. On the user's cancellation request, call `cancel_cloud_motion` with the original job ID and poll it. Cancellation and release complete only after the service confirms execution termination. Do not start replacement work automatically.

Explain independent CPU validation of the pinned 61-sphere model and time-indexed joint trajectory. Do not claim mesh enclosure, dynamics/torque qualification, real-world collision safety, actuation, NVIDIA endorsement or additional cloud planners. Reject requests to bypass tenant boundaries or access another account. Preserve all unknown and pending states.
