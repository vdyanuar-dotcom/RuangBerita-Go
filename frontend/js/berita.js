const table = document.getElementById("news-table");

async function loadNews() {
  const response = await fetch("http://localhost:8080/api/news");

  const result = await response.json();

  table.innerHTML = "";

  result.data.forEach((news) => {
    const tanggal = new Date(news.CreatedAt).toLocaleDateString("id-ID");

    table.innerHTML += `

        <tr>

            <td>${news.title}</td>

            <td>${news.Category?.title || "-"}</td>

            <td>${tanggal}</td>

            <td>

                <a
                    href="edit-news.html?id=${news.id}"
                    class="btn btn-warning btn-sm">

                    Edit

                </a>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteNews(${news.id})">

                    Hapus

                </button>

            </td>

        </tr>

        `;
  });
}

async function deleteNews(id) {
  if (!confirm("Yakin ingin menghapus berita?")) return;

  await fetch(`http://localhost:8080/api/news/${id}`, {
    method: "DELETE",
  });

  loadNews();
}

loadNews();
