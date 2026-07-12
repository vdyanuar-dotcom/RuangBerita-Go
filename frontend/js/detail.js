const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

async function loadDetail() {

    try {

        const response = await fetch(`http://localhost:8080/api/news/${slug}`);
        const result = await response.json();

        const news = result.data;

        document.title = news.title;

        document.getElementById("title").innerText = news.title;

        document.getElementById("author").innerText =
            "Penulis : " + news.Author.name;

        document.getElementById("category").innerText =
            "Kategori : " + news.Category.title;

        if(news.thumbnail){

            document.getElementById("thumbnail").src =
            "http://localhost:8080/uploads/" + news.thumbnail;

        }

        document.getElementById("content").innerHTML =
            news.content;

    } catch(err){

        console.log(err);

    }

}

loadDetail();