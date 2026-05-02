const axios = require("axios");

let AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbTE1OTBAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNTI3NiwiaWF0IjoxNzc3NzA0Mzc2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjFlYzNiNGUtZGRjOC00NDZlLWIwZmEtYTIyNjUzMjNkNmEwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXJhdmluZCByZWRkeSIsInN1YiI6IjBiN2M2NWRkLWU2OGQtNGIyMS1hMmQ5LTMyYzQwMjhmYzUyYSJ9LCJlbWFpbCI6ImFtMTU5MEBzcm1pc3QuZWR1LmluIiwibmFtZSI6ImFyYXZpbmQgcmVkZHkiLCJyb2xsTm8iOiJyYTIzMTEwMDMwMTA1NTciLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIwYjdjNjVkZC1lNjhkLTRiMjEtYTJkOS0zMmM0MDI4ZmM1MmEiLCJjbGllbnRTZWNyZXQiOiJRR3NQYnhlRFpwSlpRSnNrIn0.XXiI03YmdcZwzC-XG9u7AgatumO6shlwii45HBWRKag";

async function Log(stack, level, packageName, message) {
  try {
    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack: stack,
        level: level,
        package: packageName,
        message: message
      },
      {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`
        }
      }
    );
  } catch (error) {
    // fallback (allowed internally if API fails)
    console.error("Logging failed:", error.message);
  }
}

module.exports = Log;