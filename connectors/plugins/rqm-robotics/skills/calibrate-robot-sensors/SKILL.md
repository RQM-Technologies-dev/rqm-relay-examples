---
name: calibrate-robot-sensors
description: Check hand–eye calibration, coordinate transforms, quaternion coverage, next measurement poses or agreement between synchronized orientation sensors.
---

Use the host’s RQM connection for hosted tools, including free examples. If sign-in is required, guide the user to Connect, then Google sign-in or Create free RQM account. For email registration, verify the address, return to the same window, select I verified my email and review the connection. Never request passwords, verification links or tokens in chat. Resume the requested free tool after connection. Do not check balances, enroll projects or start purchases for onboarding. Sign-in never authorizes a paid action.

## Evaluate the available measurements

Free CPU analyses need no credits, ROS or hardware. Use one common frame, metres, radians for joints, seconds and scalar-first unit quaternions. Report degrees where indicated. Avoid universal thresholds. Treat harmonic rankings and smoothing as experiments. Report ties and tradeoffs.

Each analysis takes either `data` or `example: true`. Use an example only when the user wants a demonstration. Label it synthetic. For a real task, collect missing fields, units, timestamps, frame directions and quaternion order. Never mix example values with supplied measurements. Send only required data. Do not request credentials or unrelated logs.

- `check_frame_chain` accepts data.chain with 1 to 32 ordered links. Each link contains parent, child and transform. Put position_m and quaternion_wxyz inside transform. A_T_B transforms points from B into A. Optionally supply a direct reference between the same endpoints. Report the composed position and rotation, and closure errors if provided.
- `evaluate_hand_eye_calibration` checks an existing tool_T_camera for a fixed target. Supply at least three reference_pairs and one independent held_out_pairs entry. Each pair contains base_T_tool and camera_T_target. Confirm that held-out observations were excluded from fitting. Compare both residual sets and reference orientation coverage. This does not solve for a new transform or measure absolute accuracy.
- `analyze_orientation_coverage` takes 2 to 256 unit orientations_wxyz and up to 16 optional candidate_orientations_wxyz in a common frame. Explain that opposite quaternion signs represent the same physical rotation. QSG degrees 2, 4, 6 and 8 describe concentration. Optional comparison_orientations_wxyz accepts another 2 to 256 poses. Compare those with axis excitation. Show the conventional weakest eigenvalue ranking separately from experimental harmonic concentration changes. A higher score cannot establish reachable, safe or more accurate poses.
- recommend_next_orientation requires 1–16 candidate_orientations_wxyz with the coverage inputs. Compare the rankings and explain any disagreement. Raw indices start at zero.
- analyze_orientation_fusion takes frame and 1–128 increasing samples of time_s, 2–8 synchronized estimates_wxyz in consistent order and optional reference_wxyz throughout. A tied mean is unavailable. Check for shared bias.

Compare reference and independent held-out residuals. Explain the weakest direction when unique. Pose recommendations are analytical only. A favorable score does not establish safe motion or accurate calibration.

Answer the engineering question first. Use the returned measurements and limitations. Offer one experiment tied to the result when useful. Provide a short text explanation if the viewer is unavailable.
