const container = document.getElementById("news-container");

async function loadNews() {
    try {

        const response = await fetch("http://localhost:8080/api/news");
        const result = await response.json();

        container.innerHTML = "";

        result.data.forEach(news => {

            // Menghapus tag HTML dari content
            const text = news.content.replace(/<[^>]*>/g, "");

            // Thumbnail
            let imageUrl = "https://picsum.photos/600/350";

            if (news.thumbnail && news.thumbnail !== "") {
                imageUrl = `http://localhost:8080/uploads/${news.thumbnail}`;
            }

            container.innerHTML += `
                <div class="col-lg-4 col-md-6 mb-4">

                    <div class="card shadow h-100">

                        <img
                            src="${imageUrl}"
                            class="card-img-top"
                            alt="${news.title}"
                        >

                        <div class="card-body d-flex flex-column">

                            <h5 class="card-title">
                                ${news.title}
                            </h5>

                            <p class="card-text">
                                ${text.substring(0, 120)}...
                            </p>

                            <a href="detail.html?slug=${news.slug}" class="btn btn-primary mt-auto">
                                Baca Selengkapnya
                            </a>

                        </div>

                    </div>

                </div>
            `;
        });

    } catch (err) {

        console.error("Gagal mengambil data berita:", err);

        container.innerHTML = `
            <div class="col-12">

                <div class="alert alert-danger">

                    Gagal mengambil data dari server.

                </div>

            </div>
        `;
    }
}

loadNews();