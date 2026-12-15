console.log("Auth Loaded");

const loginForm = document.getElementById("loginForm");
const demoLogin = document.getElementById("demoLogin");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        window.location.href = "dashboard.html";
    });
}

if (demoLogin) {
    demoLogin.addEventListener("click", function() {
        window.location.href = "dashboard.html";
    });
}