import { defineMessages } from "../../../message";

export const messages = defineMessages("error.infinite", {
  "error.infinite.unavailable": "The Infinite engine is not available right now.",
  "error.infinite.badResponse": "The Infinite engine sent an answer Openbot Infinite could not read.",
  "error.infinite.requestFailed": "The Infinite engine refused the request (HTTP {status}).",
  "error.infinite.controlToken":
    "The Infinite engine control token is missing or invalid. Delete control.token and restart the engine.",
  "error.infinite.sidecarMissing":
    "The Infinite engine binary was not found. Build infinite-sidecar or set INFINITE_SIDECAR.",
  "error.infinite.sidecarFailed": "The Infinite engine could not start: {detail}",
  "error.infinite.sidecarExited": "The Infinite engine closed before it answered.",
  "error.infinite.sidecarTimeout": "The Infinite engine did not answer within 20 seconds.",
  "error.infinite.portBusy": "Port {port} is already in use by another program.",
  "error.infinite.portHeld": "{name} (PID {pid}) is using the Infinite engine port. Close it and try again.",
  "error.infinite.sidecarStale": "The old Infinite engine (PID {pids}) did not release port {port}.",
});
