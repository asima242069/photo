(function () {
  const token = localStorage.getItem("token");

  const navLogin = document.getElementById("navLogin");
  const navSignup = document.getElementById("navSignup");
  const navDash = document.getElementById("navDash");
  const navProfile = document.getElementById("navProfile");
  const navLogout = document.getElementById("navLogout");

  if (!navLogin || !navSignup || !navDash || !navProfile || !navLogout) return;

  if (token) {
    navLogin.classList.add("hidden-nav");
    navSignup.classList.add("hidden-nav");
    navDash.classList.remove("hidden-nav");
    navProfile.classList.remove("hidden-nav");
    navLogout.classList.remove("hidden-nav");
  } else {
    navDash.classList.add("hidden-nav");
    navProfile.classList.add("hidden-nav");
    navLogout.classList.add("hidden-nav");
  }

  navLogout.onclick = () => {
    localStorage.removeItem("token");
    location.href = "/";
  };
})();
