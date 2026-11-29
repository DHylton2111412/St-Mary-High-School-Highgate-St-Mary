// Group members: [Full names, IDs, lab days/times — complete before submission]
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("status").textContent = "Demo form validated. No message was sent.";
});
