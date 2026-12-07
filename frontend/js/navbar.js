
const authControls = document.getElementById("auth-controls");

if (authControls) {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    authControls.innerHTML = "";

    if (token && user) {
        const welcome = document.createElement("span");
        welcome.textContent = `Hi, ${user.name} `;

        const logoutButton = document.createElement("button");
        logoutButton.textContent = "Logout";

        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "index.html";
        });

        authControls.append(welcome, logoutButton);

    } else {
        const login = document.createElement("a");
        login.href = "login.html";
        login.textContent = "Login";

        const register = document.createElement("a");
        register.href = "register.html";
        register.textContent = "Register";

        authControls.append(login, register);
    }
}
