const weightMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const getPriorityNotifications = (notifications, n = 10) => {
  return notifications
    .map((n) => {
      const weight = weightMap[n.Type] || 0;
      const time = new Date(n.Timestamp).getTime();
      return { ...n, score: weight * 1000000000000 + time };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, n);
};