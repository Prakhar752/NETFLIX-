let API_KEY = "923f9bb8eb6eda33a348e5f8314013c8";

let movies = [];
let container = document.getElementById("movies");
let search = document.getElementById("search");

let player = document.getElementById("player");
let video = document.getElementById("video");
let closeBtn = document.getElementById("close");


async function loadMovies(type = "movie") {
  let url = "";

  if (type === "all") {
    url = `https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}`;
  } 
  else if (type === "tv") {
    url = `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}`;
  } 
  else {
    url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
  }

  let res = await fetch(url);
  let data = await res.json();

  movies = data.results;
  showMovies(movies);
}


function showMovies(list) {
  container.innerHTML = "";

  list.forEach(m => {

    let title = m.title || m.name;
    let poster = m.poster_path;

    if (!poster) return;

    let div = document.createElement("div");
    div.className = "movie";

    div.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${poster}">
      <p>${title}</p>
    `;

  
    div.onclick = async () => {
      let type = m.media_type || "movie";

      let res = await fetch(
        `https://api.themoviedb.org/3/${type}/${m.id}/videos?api_key=${API_KEY}`
      );

      let data = await res.json();

      let trailer = data.results.find(v => v.type === "Trailer");

      if (trailer) {
        video.src = `https://www.youtube.com/embed/${trailer.key}`;
        player.style.display = "block";
      } else {
        alert("No trailer found");
      }
    };

    container.appendChild(div);
  });
}


search.addEventListener("input", async () => {
  let q = search.value;

  if (q.length < 2) {
    showMovies(movies);
    return;
  }

  let res = await fetch(
    `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${q}`
  );

  let data = await res.json();
  showMovies(data.results);
});


let navItems = document.querySelectorAll("li");

navItems.forEach(item => {
  item.onclick = () => {
    let type = item.getAttribute("data-type");
    loadMovies(type);
  };
});


closeBtn.onclick = () => {
  player.style.display = "none";
  video.src = "";
};


loadMovies();