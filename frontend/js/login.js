const button = document.getElementById("btn-login");

button.onclick = () => {
  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  if (email === "admin@gmail.com" && password === "admin123") {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("message").innerText = "Email atau password salah";
  }
};
