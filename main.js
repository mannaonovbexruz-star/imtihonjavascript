const movieForm = document.querySelector("#form")
const movieInput = document.querySelector("#input")
const movieOta = document.querySelector("#moviesWrapper")
const movieSelect = document.querySelector("#select")

function renderMovies(kino){
    movieOta.innerHTML = ""; 

    if(kino.length === 0){
        movieOta.innerHTML = "<p class='text-white font-bold text-3xl'>Filmlar yo'q!</p>";
    } else {
        kino.slice(0,40).forEach(objectlar => {
            const newItem = document.createElement("li");
            newItem.className = "w-[400px] bg-white rounded-[15px] flex flex-col p-[20px] items-center";

            newItem.innerHTML = `
                <img src="${objectlar.ImageURL}">
                <h2 class="text-center mt-6">${objectlar.Title}</h2>
                <div>
                    <span>${objectlar.imdb_rating}</span> ||
                    <span>${objectlar.movie_year}</span> ||
                    <span>${objectlar.runtime}</span>
                </div>
                <p>${objectlar.Categories}</p>
                <button class="bg-[#ff0000] mt-11 text-[#fff] rounded px-[20px] py-[10px]">
                    Add to watchlist
                </button>
            `;

            movieOta.appendChild(newItem);
        });
    }
}


renderMovies(movies);

function getTopMovies(list) {
    return list.slice(0, 40); 
}


movieForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputQitmati = movieInput.value.toLowerCase();

    const filteredMovies = movies.filter(
        movie => movie.Title && typeof movie.Title === "string" && movie.Title.toLowerCase().includes(inputQitmati)
    );


    renderMovies(getTopMovies(filteredMovies));
});


movieSelect.addEventListener("change", (e) => {
    const selectedSort = e.target.value;

    let validMovies = movies.filter(movie => movie.Title && typeof movie.Title === "string");

    validMovies = getTopMovies(validMovies);

    let sortedMovies = [];

    if (selectedSort === "A-Z") {
        sortedMovies = [...validMovies].sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (selectedSort === "Z-A") {
        sortedMovies = [...validMovies].sort((a, b) => b.Title.localeCompare(a.Title));
    }

    renderMovies(sortedMovies);
});






