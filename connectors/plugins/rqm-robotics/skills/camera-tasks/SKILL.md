---
name: camera-tasks
description: Preview a hosted marker-centering simulation, request operator approval, run an approved simulation, cancel it or compare results. Check availability when a user asks about a supervised ROS pan–tilt camera.
---

Use the host’s RQM connection for hosted tools, including free examples. If sign-in is required, guide the user to Connect, then Google sign-in or Create free RQM account. For email registration, verify the address, return to the same window, select I verified my email and review the connection. Never request passwords, verification links or tokens in chat. Resume the requested free tool after connection. Do not check balances, enroll projects or start purchases for onboarding. Sign-in never authorizes a paid action.

## Hosted marker simulation

Use the user's selected personal connection. To add the hosted simulator, review a pending goal or revoke access, direct the operator to **Devices and approvals** in their RQM account. Never ask for codes, tokens or credentials.

Ask which account or camera to use if ambiguous. A request to list devices or preview a pose ends there. Account confirmation is separate from a request to execute. Use the original task and device IDs throughout.

1. Use list_connected_devices, get_device_capabilities and observe_device_state. Report source, receipt age and units. A stale value is historical. Obtain a fresh reading before previewing a task. If empty, explain how to add a simulator or start a paired channel. Sensor enrollments are observation-only. Check the account capability before discussing a supervised pose.
2. For the hosted simulator only, use preview_physical_task with the observed device_id and marker_id. Explain the goal, angular changes, bounds, expiry and task_id. On request use request_task_authorization for that exact device_id and task_id. The operator refreshes Devices and approvals and approves or denies there. Chat messages cannot approve a task.
3. Use get_physical_task_status. Only after approval and a user request use execute_physical_task with the same IDs. Use cancel_physical_task to cancel. After an uncertain response recover the original task. Never generate a replacement without a new user request.
4. Use get_physical_task_result and compare_intent_to_outcome. Separate simulated setpoints, simulated encoder response and residual image error. Only report simulation success with verified evidence of two continuous seconds within 2% on both axes. Offer to examine orientation coverage. Never infer real motion, physical success or permission to actuate. No charge applies to this simulation.

## Separate supervised camera preview

The public RQM Robotics service supports sensor observations and simulated camera tasks only. Never offer physical dispatch on that service. The following applies exclusively to a separately commissioned installation. Check get_robotics_lab_capability first. Require hardware_enabled, a fresh ros.pan_tilt.supervised.v1 device, supervised permission and set_pan_tilt in its capabilities. All other pairings remain observation-only. The operator uses Camera Setup, a separate camera code and the local bridge. Ask for the exact absolute pan and tilt if missing. Use whole milliradians in pan, tilt order. Never infer a pose from a simulation, an image or a raw sensor message.

For a physical preview send device_id and target_mrad only. Explain the measured start, requested absolute angles, local limits, expiry and task ID. Present request_task_authorization only at the user's request. The operator reviews this one pose in Devices and approvals. Chat cannot approve. After authorized status and an explicit dispatch request use execute_physical_task with device_id, task_id and physical_digest copied exactly from the preview digest. A queued task still requires local confirmation. Do not request codes or type the operator's confirmation.

Recover the original task ID after connection loss. A cancellation request is pending until controller acknowledgment. If uncertain, have the operator check the controller locally. Never retry or assume a stop. Compare target_mrad, measured_mrad and residuals. Report ROS feedback as controller-reported. Physical origin cannot be independently established from a ROS message. Do not certify a physical stop, visual marker centering or safety.

Never accept arbitrary ROS topics, services, shell instructions or controller endpoints. Never convert a simulated pose into a physical command.
