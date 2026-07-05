const container = document.getElementById("news-container");

async function loadNews() {

    try {

        const response = await fetch("http://localhost:8080/api/news");
        const result = await response.json();

        container.innerHTML = "";

        result.data.forEach(news => {

            container.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow">

                        <img src="http://localhost:8080/uploads/${news.thumbnail}"
                             class="card-img-top"
                             style="height:220px;object-fit:cover;">

                        <div class="card-body">

                            <h5>${news.title}</h5>

                            <p>
                                ${news.content.substring(0,100)}...
                            </p>

                            <a href="detail.html?slug=${news.slug}" class="btn btn-primary">
                                Baca Selengkapnya
                            </a>

                        </div>
                    </div>
                </div>
            `;

        });

    } catch (err) {

        console.log(err);

    }

}

loadNews();