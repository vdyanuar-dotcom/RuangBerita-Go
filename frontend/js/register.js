const button = document.getElementById("btn-register");
const API_URL = "http://localhost:8080/api/register";

button.onclick = async () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const messageEl = document.getElementById("message");

  messageEl.className = "mt-3 mb-0";
  messageEl.innerText = "";

  if (!name || !email || !password) {
    messageEl.classList.add("text-danger");
    messageEl.innerText = "Semua kolom wajib diisi";
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!data.success) {
      messageEl.classList.add("text-danger");
      messageEl.innerText = data.message || "Registrasi gagal";
      return;
    }

    messageEl.classList.add("text-success");
    messageEl.innerText = "Registrasi berhasil, mengalihkan ke halaman login...";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  } catch (err) {
    messageEl.classList.add("text-danger");
    messageEl.innerText = "Tidak bisa terhubung ke server";
  }
};