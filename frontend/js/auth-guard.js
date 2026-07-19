// Sertakan script ini di <head> setiap halaman admin (dashboard.html, berita.html, create-news.html, edit-news.html)
// sebelum script lain, supaya orang yang belum login / bukan admin langsung dilempar ke login.html

(function () {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token || !user || user.role !== 1) {
    window.location.href = "login.html";
  }
})();