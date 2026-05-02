const axios = require("axios");
const Log = require("../logging_middleware/logger");

// 🔴 Paste your token here
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbTE1OTBAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNTI3NiwiaWF0IjoxNzc3NzA0Mzc2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjFlYzNiNGUtZGRjOC00NDZlLWIwZmEtYTIyNjUzMjNkNmEwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXJhdmluZCByZWRkeSIsInN1YiI6IjBiN2M2NWRkLWU2OGQtNGIyMS1hMmQ5LTMyYzQwMjhmYzUyYSJ9LCJlbWFpbCI6ImFtMTU5MEBzcm1pc3QuZWR1LmluIiwibmFtZSI6ImFyYXZpbmQgcmVkZHkiLCJyb2xsTm8iOiJyYTIzMTEwMDMwMTA1NTciLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIwYjdjNjVkZC1lNjhkLTRiMjEtYTJkOS0zMmM0MDI4ZmM1MmEiLCJjbGllbnRTZWNyZXQiOiJRR3NQYnhlRFpwSlpRSnNrIn0.XXiI03YmdcZwzC-XG9u7AgatumO6shlwii45HBWRKag";

// Priority weights
const weightMap = {
  Placement: 3,
  Result: 2,
  Event: 1
};

async function getTopNotifications() {
  try {
    // 🔹 Log API call start
    await Log("frontend", "info", "api", "Fetching notifications");

    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`
        }
      }
    );

    let notifications = response.data.notifications;

    // 🔹 Log success
    await Log("frontend", "info", "api", "Notifications fetched successfully");

    // 🔹 Calculate priority score
    notifications.forEach((n) => {
      const weight = weightMap[n.Type] || 0;
      const time = new Date(n.Timestamp).getTime();
      n.score = weight * 1000000000000 + time;
    });

    await Log("frontend", "debug", "utils", "Priority calculated");

    // 🔹 Sort by priority
    notifications.sort((a, b) => b.score - a.score);

    // 🔹 Take top 10
    const top10 = notifications.slice(0, 10);

    console.log("\n🔥 TOP 10 PRIORITY NOTIFICATIONS:\n");

    top10.forEach((n, index) => {
      console.log(
        `${index + 1}. [${n.Type}] ${n.Message} (${n.Timestamp})`
      );
    });

    await Log("frontend", "info", "component", "Top 10 displayed");
  } catch (error) {
    await Log("frontend", "info", "api", "Fetching notifications");
    console.error("Error:", error.message);
  }
}

getTopNotifications();