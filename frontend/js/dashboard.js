async function loadDashboard() {

    try{

        const response = await fetch("http://localhost:8080/api/news");

        const result = await response.json();

        document.getElementById("total-news").innerText = result.data.length;

    }catch(e){

        console.log(e);

    }

}

loadDashboard();