// Group members: [Full names, IDs, lab days/times — complete before submission]
// Example login flow. Demo credentials are public, not real security.
const form = document.getElementById("loginForm");
const demoUsers = [{username:"admin",password:"demo123",role:"admin"},{username:"teacher",password:"demo123",role:"teacher"},{username:"viewer",password:"demo123",role:"viewer"}];
if(form) form.addEventListener("submit", function(event){
  event.preventDefault();
  const user = demoUsers.find(u => u.username === document.getElementById("username").value && u.password === document.getElementById("password").value);
  if(!user){document.getElementById("status").textContent="Invalid credentials.";return;}
  sessionStorage.setItem("schoolPortal.role", user.role);
  location.href = user.role + ".html";
});
function requireRole(role){
  if(sessionStorage.getItem("schoolPortal.role") !== role) location.replace("login.html");
}
const logout = document.getElementById("logout");
if(logout) logout.addEventListener("click", function(){sessionStorage.removeItem("schoolPortal.role");location.replace("login.html");});
// TODO: replace the example users with the agreed mock user records and test all role routes.
