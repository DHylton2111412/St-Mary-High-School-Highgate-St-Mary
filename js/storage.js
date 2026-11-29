// Group members: [Full names, IDs, lab days/times — complete before submission]
// Example shared storage helpers. Use mock data only.
function readData(key, fallback = []) {
  const raw = localStorage.getItem("schoolPortal." + key);
  return raw === null ? fallback : JSON.parse(raw);
}
function saveData(key, value) {
  localStorage.setItem("schoolPortal." + key, JSON.stringify(value));
}
// TODO: agree on shared record fields and seed sample students, subjects, grades and payments.
