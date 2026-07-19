const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

const title = document.getElementById("title");
const category = document.getElementById("category");
const date = document.getElementById("date");
const author = document.getElementById("author");
const thumbnail = document.getElementById("thumbnail");
const content = document.getElementById("content");

const authorName = document.getElementById("author-name");
const authorPhoto = document.getElementById("author-photo");

const popularContainer = document.getElementById("popular-news");
const relatedContainer = document.getElementById("related-news");

async function loadDetail() {
  try {
    const response = await fetch(`http://localhost:8080/api/news/${slug}`);
    const result = await response.json();

    const news = result.data;

    title.innerText = news.title;

    category.innerText = news.Category?.title || "UMUM";

    author.innerText = "Oleh " + (news.Author?.name || "-");

    const d = new Date(news.CreatedAt);

    date.innerText = d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    if (news.thumbnail && news.thumbnail !== "") {
      thumbnail.src = `http://localhost:8080/uploads/${news.thumbnail}`;
    } else {
      thumbnail.src = "https://picsum.photos/900/500";
    }

    content.innerHTML = news.content;

    authorName.innerText = news.Author?.name || "-";

    if (news.Author?.photo && news.Author.photo !== "") {
      authorPhoto.src = `http://localhost:8080/uploads/${news.Author.photo}`;
    } else {
      authorPhoto.src =
        "https://ui-avatars.com/api/?name=" +
        encodeURIComponent(news.Author?.name || "Author");
    }

    // ==========================
    // LOAD BERITA TERKAIT
    // ==========================

    loadRelatedNews(news.news_category_id, news.slug);
  } catch (err) {
    console.log(err);
  }
}

async function loadPopularNews() {
  try {
    const response = await fetch("http://localhost:8080/api/popular");
    const result = await response.json();

    popularContainer.innerHTML = "";

    result.data.forEach((news) => {
      let image = "https://picsum.photos/120/80";

      if (news.thumbnail && news.thumbnail !== "") {
        image = `http://localhost:8080/uploads/${news.thumbnail}`;
      }

      popularContainer.innerHTML += `
      <div class="popular-item">

        <img src="${image}">

        <div>

          <a href="detail.html?slug=${news.slug}">
            ${news.title}
          </a>

        </div>

      </div>
      `;
    });
  } catch (err) {
    console.log(err);
  }
}

async function loadRelatedNews(categoryID, currentSlug) {
  try {
    const response = await fetch(
      `http://localhost:8080/api/related/${categoryID}/${currentSlug}`,
    );

    const result = await response.json();

    relatedContainer.innerHTML = "";

    if (!result.data || result.data.length == 0) {
      relatedContainer.innerHTML = "<p>Tidak ada berita terkait.</p>";

      return;
    }

    result.data.forEach((news) => {
      let image = "https://picsum.photos/600/350";

      if (news.thumbnail && news.thumbnail != "") {
        image = `http://localhost:8080/uploads/${news.thumbnail}`;
      }

      relatedContainer.innerHTML += `

    <div class="col-12 mb-3">

        <a href="detail.html?slug=${news.slug}" class="related-card">

            <img
                src="${image}"
                class="related-image">

            <div class="related-content">

                <span class="related-category">

                    ${news.Category?.title || "UMUM"}

                </span>

                <h5 class="related-title">

                    ${news.title}

                </h5>

                <small class="related-date">

                    ${new Date(news.CreatedAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    })}

                </small>

            </div>

        </a>

    </div>

    `;
    });
  } catch (err) {
    console.log(err);
  }
}

loadDetail();
loadPopularNews();
