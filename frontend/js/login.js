const button = document.getElementById("btn-login");

const API_URL = "http://localhost:8080/api/login";

button.onclick = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const messageEl = document.getElementById("message");

  messageEl.innerText = "";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!data.success) {
      messageEl.innerText = data.message || "Email atau password salah";
      return;
    }

    // Simpan token & data user
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    // Redirect sesuai role
    if (data.user.role === 1) {
      window.location.href = "dashboard.html";
    } else {
      window.location.href = "../index.html";
    }
  } catch (err) {
    messageEl.innerText = "Tidak bisa terhubung ke server";
  }
};