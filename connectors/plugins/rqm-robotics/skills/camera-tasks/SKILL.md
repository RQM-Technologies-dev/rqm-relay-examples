---
name: camera-tasks
description: Preview virtual marker centering, request operator approval, run or cancel an approved hosted camera simulation and compare simulated results.
---

If Claude asks for sign-in, use the connection guidance in the rqm-robotics skill.

## Hosted marker simulation

Camera tasks run only in the hosted simulator. If someone requests real movement, explain this limit and stop. Offer a simulated experiment only if they want one. Never substitute a simulation for a requested physical action or report simulated results as observations.

Use the user's selected personal connection. To add the hosted simulator, review a pending goal or revoke access, direct the operator to **Devices and approvals** in their RQM account. Never ask for codes, tokens or credentials.

Ask which account or camera to use if ambiguous. A request to list devices or preview a simulation ends there. Account confirmation is separate from a request to execute. Use the original task and device IDs throughout.

1. Use list_connected_devices, get_device_capabilities and observe_device_state. Report source, receipt age and units. A stale value is historical. Obtain a fresh reading before previewing a task. Paired sensor channels are read-only. Proceed only when the device reports a simulation source and supports center_marker. If unavailable, explain how to add a hosted simulator and stop.
2. For the hosted simulator only, use preview_physical_task with the observed device_id and marker_id. Explain the goal, angular changes, bounds, expiry and task_id. On request use request_task_authorization for that exact device_id and task_id. The operator refreshes Devices and approvals and approves or denies there. Chat messages cannot approve a task.
3. Use get_physical_task_status. Only after confirming authorized status for the unexpired task and receiving an explicit request to run it use execute_physical_task with the same IDs. Use cancel_physical_task only on request and confirm the resulting state. After an uncertain response recover the original task. Never generate a replacement without a new user request.
4. Use get_physical_task_result and compare_intent_to_outcome. Separate simulated setpoints, simulated encoder response and residual image error. Only report simulation success with verified evidence of two continuous seconds within 2% on both axes. Offer to examine orientation coverage. Never infer real motion, physical success or permission to actuate. No charge applies to this simulation.
