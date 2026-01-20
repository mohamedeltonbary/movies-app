console.log("Ahmed");

// =====================
// عناصر الصفحة
// =====================
const moviesRow = document.getElementById("movies-row");
const nowPlayingBtn = document.getElementById("nowPlaying");
const popularBtn = document.getElementById("popular");
const topRatedBtn = document.getElementById("topRated");
const trendingBtn = document.getElementById("trending");
const searchInput = document.getElementById("searchInput");
const toggleBtn = document.getElementById("toggleSidebar");
const sidebar = document.querySelector(".sidepar");

// =====================
// Sound
// =====================
const clickSound = new Audio("sounds/button-click-289742.mp3");

// =====================
// ثوابت انا هنا عملت كدا ي باشمهندس احمد لان هو ف لما انا عملت console لقيت مفيش https وكدا
// =====================
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

// =====================
// لينكات الـ API
// =====================
const POPULAR_API = "https://api.themoviedb.org/3/movie/popular";
const NOW_PLAYING_API = "https://api.themoviedb.org/3/movie/now_playing";
const TOP_RATED_API = "https://api.themoviedb.org/3/movie/top_rated";
const TRENDING_API = "https://api.themoviedb.org/3/trending/movie/day";
const SEARCH_API = "https://api.themoviedb.org/3/search/movie";

// =====================
// Authorization
// =====================
const options = {
  headers: {
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYmU4MTkwNmZiM2JlNDg1ZTkwMTdiZWFmMDJjMGI5OCIsIm5iZiI6MTc2ODI0Mzg2OC4zOTMsInN1YiI6IjY5NjU0MjljZTlmYjQyOTY3NDdiMWNmOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KjIP3JmJ3gjZT8BybKSLDNVoBGS0CU7mIJ4XTJXbO4k",
    "Content-Type": "application/json;charset=utf-8",
  },
};

// =====================
// دالة تجيب أفلام
// =====================
let movies = [];
async function getMovies(apiUrl) {
  try {
    const response = await fetch(apiUrl, options);
    const data = await response.json();
    console.log(data);
    if (!data.results) return;

    movies = data.results;
    displayMovies();
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

// =====================
// Search
// =====================
async function searchMovies(query) {
  if (query.trim() === "") {
    getMovies(POPULAR_API);
    return;
  }

  try {
    const response = await fetch(
      // الحته دى انا جيبها من شات عشان لو دخل لينك غلط وكدا هو يظبطه
      `${SEARCH_API}?query=${encodeURIComponent(query)}`,
      options,
    );
    const data = await response.json();

    if (!data.results) return;

    movies = data.results;
    displayMovies();
  } catch (error) {
    console.error("Search Error:", error);
  }
}

searchInput.addEventListener("keyup", () => {
  searchMovies(searchInput.value);
});

// =====================
// عرض الأفلام
// =====================
function displayMovies() {
  moviesRow.innerHTML = "";

  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    if (!movie.poster_path) continue;

    moviesRow.innerHTML += `
      <div class="col-md-4 col-sm-6 mb-4">
        <div class="card movie-card">
          <img src="${IMAGE_BASE + movie.poster_path}" class="card-img-top" alt="${movie.title}">
          <div class="movie-overlay">
            <h5>${movie.title}</h5>
            <p class="rate">⭐⭐⭐ ${movie.vote_average.toFixed(1)}</p>
            <p class="overview">
              ${movie.overview ? movie.overview.slice(0, 150) + "..." : "No description"}
            </p>
          </div>
        </div>
      </div>
    `;
  }
}

// =====================
// أزرار التصنيفات + صوت
// =====================
popularBtn.addEventListener("click", () => {
  clickSound.currentTime = 0;
  clickSound.play();
  getMovies(POPULAR_API);
});

nowPlayingBtn.addEventListener("click", () => {
  clickSound.currentTime = 0;
  clickSound.play();
  getMovies(NOW_PLAYING_API);
});

topRatedBtn.addEventListener("click", () => {
  clickSound.currentTime = 0;
  clickSound.play();
  getMovies(TOP_RATED_API);
});

trendingBtn.addEventListener("click", () => {
  clickSound.currentTime = 0;
  clickSound.play();
  getMovies(TRENDING_API);
});

// =====================
// تحميل أولي
// =====================
getMovies(POPULAR_API);

// =====================
// سايدبار + تغيير الأيقونة + صوت
// =====================
toggleBtn.addEventListener("click", () => {
  clickSound.currentTime = 0; // هنا انا برجع الصوت ل البدياه الا كدا ممكن لما ادوس كذا مره ما يشتغلش وبتاع
  clickSound.play();

  sidebar.classList.toggle("closed");

  if (!sidebar.classList.contains("closed")) {
    toggleBtn.classList.remove("fa-bars");
    toggleBtn.classList.add("fa-xmark");
  } else {
    toggleBtn.classList.remove("fa-xmark");
    toggleBtn.classList.add("fa-bars");
  }
});

// =====================
// صوت عند الضغط على كارت فيلم
// =====================
document.addEventListener("click", (e) => {
  if (e.target.closest(".movie-card")) {
    clickSound.currentTime = 0;
    clickSound.play();
  }
});
