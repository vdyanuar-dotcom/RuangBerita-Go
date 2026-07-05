const container = document.getElementById("news-container");

for(let i=1;i<=6;i++){

container.innerHTML += `
<div class="col-md-4">

<div class="card">

<img src="https://picsum.photos/400/200?random=${i}" class="card-img-top">

<div class="card-body">

<h5>Judul Berita ${i}</h5>

<p>
Ini hanya contoh tampilan.
</p>

<a href="#" class="btn btn-primary">
Baca Selengkapnya
</a>

</div>

</div>

</div>
`;

}