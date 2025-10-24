const button = document.getElementById("button");
const title = document.getElementById("title");
const body = document.body;

button.addEventListener("click", () => {

  if (body.classList.contains("light")) {

    body.classList.replace("light", "dark");
    title.textContent = "Dark Mode 🌙";
    button.textContent = "Switch to Light Mode ☀️";
  } else {

    body.classList.replace("dark", "light");
    title.textContent = "Light Mode ☀️";
    button.textContent = "Switch to Dark Mode 🌙";
  }
});