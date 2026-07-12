const container = document.getElementById("news-container");
const title = document.getElementById("category-title");

// Ambil slug dari URL
const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

async function loadCategoryNews() {

    try {

        const response = await fetch(`http://localhost:8080/api/categories/${slug}`);
        const result = await response.json();

        title.innerText = result.category.title;

        container.innerHTML = "";

        result.data.forEach(news => {

            const text = news.content.replace(/<[^>]*>/g, "");

            let imageUrl = "https://picsum.photos/600/350";

            if (news.thumbnail && news.thumbnail !== "") {
                imageUrl = `http://localhost:8080/uploads/${news.thumbnail}`;
            }

            container.innerHTML += `
                <div class="col-lg-4 col-md-6 mb-4">

                    <div class="news-card h-100">

                        <img src="${imageUrl}" alt="${news.title}">

                        <div class="news-card-body">

                            <div class="news-category">
                                ${news.Category.title}
                            </div>

                            <div class="news-title">
                                ${news.title}
                            </div>

                            <div class="news-desc">
                                ${text.substring(0,120)}...
                            </div>

                            <div class="news-footer">

                                <span>
                                    Oleh: ${news.Author.name}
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

        console.error(err);

    }

}

loadCategoryNews();