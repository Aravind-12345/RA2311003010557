import { Log } from "../middleware/logger";

// mock data (safe fallback)
const mockNotifications = [
  {
    ID: "1",
    Type: "Event",
    Message: "farewell",
    Timestamp: "2026-05-01 10:00:00",
  },
  {
    ID: "2",
    Type: "Result",
    Message: "mid-sem",
    Timestamp: "2026-05-01 18:07:57",
  },
  {
    ID: "3",
    Type: "Placement",
    Message: "Apple Inc. hiring",
    Timestamp: "2026-05-02 04:38:27",
  },
  {
    ID: "4",
    Type: "Placement",
    Message: "PayPal hiring",
    Timestamp: "2026-05-02 01:08:09",
  },
  {
    ID: "5",
    Type: "Result",
    Message: "external exam",
    Timestamp: "2026-05-01 20:00:00",
  },
];

export const fetchNotifications = async () => {
  await Log("frontend", "info", "api", "Fetching notifications");

  return new Promise((resolve) => {
    setTimeout(() => resolve(mockNotifications), 300);
  });
};