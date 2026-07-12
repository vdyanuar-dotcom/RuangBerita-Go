const container = document.getElementById("news-container");

const heroTitle = document.getElementById("hero-title");
const heroImage = document.getElementById("hero-image");
const heroButton = document.getElementById("hero-button");
const heroCategory = document.getElementById("hero-category");
const heroDate = document.getElementById("hero-date");
const heroContentText = document.getElementById("hero-content-text");

const categoryMenu = document.getElementById("category-menu");

/* ==========================
   LOAD KATEGORI
========================== */

async function loadCategories() {
  try {
    const response = await fetch("http://localhost:8080/api/categories");
    const result = await response.json();

    categoryMenu.innerHTML = "";

    result.data.forEach((category) => {
      categoryMenu.innerHTML += `
                <li>
                    <a class="dropdown-item"
                       href="category.html?slug=${category.slug}">
                        ${category.title}
                    </a>
                </li>
            `;
    });
  } catch (err) {
    console.error("Gagal mengambil kategori:", err);
  }
}

/* ==========================
   LOAD BERITA
========================== */

async function loadNews() {
  try {
    const response = await fetch("http://localhost:8080/api/news");
    const result = await response.json();

    if (!result.data || result.data.length === 0) {
      container.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-warning">
                        Belum ada berita.
                    </div>
                </div>
            `;

      return;
    }

    // ======================
    // HERO
    // ======================

    const hero = result.data[0];

    const heroText = hero.content.replace(/<[^>]*>/g, "");

    heroTitle.innerText = hero.title;

    heroContentText.innerText = heroText.substring(0, 180) + "...";

    heroImage.src = `http://localhost:8080/uploads/${hero.thumbnail}`;

    heroButton.href = `detail.html?slug=${hero.slug}`;

    heroCategory.innerText = hero.Category?.title || "UMUM";

    const date = new Date(hero.CreatedAt);

    heroDate.innerText = date.toLocaleDateString("id-ID");

    // ======================
    // CARD BERITA
    // ======================

    container.innerHTML = "";

    result.data.slice(1).forEach((news) => {
      const text = news.content.replace(/<[^>]*>/g, "");

      let imageUrl = "https://picsum.photos/600/350";

      if (news.thumbnail && news.thumbnail !== "") {
        imageUrl = `http://localhost:8080/uploads/${news.thumbnail}`;
      }

      container.innerHTML += `

                <div class="col-lg-4 col-md-6 mb-4">

                    <div class="news-card h-100">

                        <img
                            src="${imageUrl}"
                            alt="${news.title}">

                        <div class="news-card-body">

                            <div class="news-category">

                                ${news.Category?.title || "UMUM"}

                            </div>

                            <div class="news-title">

                                ${news.title}

                            </div>

                            <div class="news-desc">

                                ${text.substring(0, 120)}...

                            </div>

                            <div class="news-footer">

                                <span>

                                    Oleh :
                                    ${news.Author?.name || "-"}

                                </span>

                                <a href="detail.html?slug=${news.slug}">

                                    Baca Selengkapnya →

                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            `;
    });
  } catch (err) {
    console.error("Gagal mengambil berita:", err);

    container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    Gagal mengambil data dari server.
                </div>
            </div>
        `;
  }
}

/* ==========================
   JALANKAN
========================== */

loadCategories();
loadNews();
