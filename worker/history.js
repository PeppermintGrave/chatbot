// Public page: cap the input so one visitor can't send huge requests
export function cleanHistory(body) {
  const history = JSON.parse(body)
    .filter(m => m.role === "user" || m.role === "assistant")
    .slice(-11)
    .map(m => ({ role: m.role, content: String(m.content).slice(0, 500) }));
  while (history.length && history[0].role !== "user") history.shift();
  return history;
}
