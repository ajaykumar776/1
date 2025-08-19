import { io } from "socket.io-client";

const SOCKET_SERVER_URL =
  process.env.REACT_APP_QL_API_SOCKET_URL ?? "http://localhost:3000";
export const socket = io(SOCKET_SERVER_URL, {
  transports: ["websocket"],      // skip long-polling fallback
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 1000,
  autoConnect: true,              // default; connects as soon as ctor runs
  timeout: 10000,                 // fail a single attempt after 10 s
});

socket.on("connect", () => {
  console.log("✅ Socket connected:", socket.id);

  const userId = localStorage.getItem("userId");
  if (userId) {
    socket.emit("registerUser", userId);
  }
});

socket.on("disconnect", (reason) => {
  console.warn("⚠️ Socket disconnected:", reason);
});

socket.on("connect_error", (err) => {
  console.error("❌ Initial connection error:", err.message);
});

socket.io.on("reconnect_attempt", (attempt) => {
  console.log(`🔄 Reconnect attempt #${attempt + 1}…`);
});
