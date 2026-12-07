const articles = [
    { id: 1, title: "Articolo 1", description: "Descrizione breve dell'articolo 1." },
    { id: 2, title: "Articolo 2", description: "Descrizione breve dell'articolo 2." },
    { id: 3, title: "Articolo 3", description: "Descrizione breve dell'articolo 3." },
    { id: 4, title: "Articolo 4", description: "Descrizione breve dell'articolo 4." },
    { id: 5, title: "Articolo 5", description: "Descrizione breve dell'articolo 5." },
    { id: 6, title: "Articolo 6", description: "Descrizione breve dell'articolo 6." },
    { id: 7, title: "Articolo 7", description: "Descrizione breve dell'articolo 7." },
    { id: 8, title: "Articolo 8", description: "Descrizione breve dell'articolo 8." },
    { id: 9, title: "Articolo 9", description: "Descrizione breve dell'articolo 9." }
];

let btnGenerate = document.querySelector('#btn_generate');
let btnReset = document.querySelector('#btn_reset');
let containerCards = document.querySelector('#cards');
let alertBox = document.querySelector('#mex');

let currentIndex = 0;
let articlesPerPage = 3;

btnGenerate.addEventListener('click', ()=>{
    let nextArticles = articles.slice(currentIndex, currentIndex + articlesPerPage);
    nextArticles.forEach((art)=> {
        containerCards.innerHTML +=`
            <div class="col-12 col-md-4 mb-3">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${art.title}</h5>
                        <p class="card-text">${art.description}</p>
                    </div>
                </div>
            </div>
        
        `;
    });
    currentIndex += articlesPerPage;
    if(currentIndex >= articles.length){
        btnGenerate.classList.add('d-none');
        alertBox.classList.remove('d-none');
    }
    
});
btnReset.addEventListener('click', ()=> {
    containerCards.innerHTML = "";
    alertBox.classList.add('d-none');
    btnGenerate.classList.remove('d-none');
    currentIndex = 0;
});