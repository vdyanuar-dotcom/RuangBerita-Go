let editor;

ClassicEditor.create(document.querySelector("#content"))
.then(e=>{
    editor = e;
});

const title = document.getElementById("title");
const slug = document.getElementById("slug");
const category = document.getElementById("category");
const author = document.getElementById("author");
const thumbnail = document.getElementById("thumbnail");
const form = document.getElementById("newsForm");


/* ===========================
   LOAD KATEGORI
=========================== */

async function loadCategories(){

    const res = await fetch("http://localhost:8080/api/categories");

    const result = await res.json();

    category.innerHTML="";

    result.data.forEach(cat=>{

        category.innerHTML += `
            <option value="${cat.id}">
                ${cat.title}
            </option>
        `;

    });

}


/* ===========================
   LOAD AUTHOR
=========================== */

async function loadAuthors(){

    const res = await fetch("http://localhost:8080/api/authors");

    const result = await res.json();

    author.innerHTML="";

    result.data.forEach(item=>{

        author.innerHTML += `
            <option value="${item.id}">
                ${item.name}
            </option>
        `;

    });

}


/* ===========================
   AUTO SLUG
=========================== */

title.addEventListener("keyup",()=>{

    slug.value = title.value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9 ]/g,"")
        .replace(/\s+/g,"-");

});


/* ===========================
   SIMPAN
=========================== */

form.addEventListener("submit",async(e)=>{

    e.preventDefault();

    const formData = new FormData();

    formData.append("title",title.value);

    formData.append("slug",slug.value);

    formData.append("content",editor.getData());

    formData.append("news_category_id",category.value);

    formData.append("author_id",author.value);

    if(thumbnail.files.length>0){

        formData.append("thumbnail",thumbnail.files[0]);

    }

    const res = await fetch("http://localhost:8080/api/news",{

        method:"POST",

        body:formData

    });

    const result = await res.json();

    if(result.success){

        alert("Berita berhasil ditambahkan");

        window.location.href="berita.html";

    }else{

        alert(result.message);

    }

});


loadCategories();

loadAuthors();