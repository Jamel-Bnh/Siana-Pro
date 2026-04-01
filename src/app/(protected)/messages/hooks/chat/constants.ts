export const MESSAGE_PAGE_SIZE = 50;
export const HEARTBEAT_INTERVAL_MS = 25_000;
export const RECONNECT_DELAY_MS = 3_000;
export const READ_THROTTLE_MS = 1_500;

export type ConnectionState = "connecting" | "connected" | "disconnected";
