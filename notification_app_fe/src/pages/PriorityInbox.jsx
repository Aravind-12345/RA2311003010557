import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import { getPriorityNotifications } from "../utils/priority";
import { Card, CardContent, Typography } from "@mui/material";

export default function PriorityInbox() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchNotifications().then((res) => {
      setData(getPriorityNotifications(res, 10));
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Priority Inbox (Top 10)</h2>

      {data.map((n) => (
        <Card key={n.ID} style={{ marginTop: "10px" }}>
          <CardContent>
            <Typography variant="h6">{n.Message}</Typography>
            <Typography>{n.Type}</Typography>
            <Typography variant="body2">{n.Timestamp}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}