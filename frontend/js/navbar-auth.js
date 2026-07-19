(function () {
  const authArea = document.getElementById("auth-area");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  if (!authArea) return;

  if (token && user) {
    authArea.innerHTML = `
      <div class="dropdown">
        <a href="#"
          class="btn btn-link text-dark dropdown-toggle d-flex align-items-center"
          data-bs-toggle="dropdown">

          <span
            class="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white me-2"
            style="width: 32px; height: 32px; font-size: 14px;"
          >
            ${user.name.charAt(0).toUpperCase()}
          </span>

          ${user.name}
        </a>

        <ul class="dropdown-menu dropdown-menu-end">
          ${
            user.role === 1
              ? `<li><a class="dropdown-item" href="admin/dashboard.html">Dashboard Admin</a></li>`
              : ""
          }

          <li>
            <a class="dropdown-item text-danger" href="#" id="btn-logout">
              Logout
            </a>
          </li>
        </ul>
      </div>
    `;

    document.getElementById("btn-logout").onclick = (e) => {
      e.preventDefault();
      localStorage.clear();
      window.location.reload();
    };
  }
})();