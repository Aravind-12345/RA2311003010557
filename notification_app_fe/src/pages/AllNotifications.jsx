import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import { Card, CardContent, Typography } from "@mui/material";

export default function AllNotifications() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchNotifications().then(setData);
  }, []);

  const filteredData =
    filter === "All" ? data : data.filter((n) => n.Type === filter);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Notifications</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Placement">Placement</option>
        <option value="Result">Result</option>
        <option value="Event">Event</option>
      </select>

      {filteredData.map((n) => (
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