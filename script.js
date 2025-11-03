async function fetchNews(category) {
  const country = document.getElementById("country").value;
  const newsContainer = document.getElementById("newsContainer");

  newsContainer.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(`/api/news?country=${country}&category=${category}`);
    const data = await response.json();

    if (!data.articles || data.articles.length === 0) {
      newsContainer.innerHTML = "<p>No news found! Try another country or category.</p>";
      return;
    }

    newsContainer.innerHTML = data.articles.map(article => `
      <div class="col-md-4">
        <div class="card">
          <img src="${article.urlToImage || 'https://via.placeholder.com/150'}" class="card-img-top" alt="News Image">
          <div class="card-body">
            <h5 class="card-title">${article.title}</h5>
            <p class="card-text">${article.description || ''}</p>
            <a href="${article.url}" target="_blank" class="btn btn-primary">Read More</a>
          </div>
        </div>
      </div>
    `).join("");

  } catch (err) {
    newsContainer.innerHTML = "<p>Error fetching news!</p>";
    console.error(err);
  }
}

// Initial fetch
document.addEventListener("DOMContentLoaded", () => fetchNews("general"));

// Category links
document.querySelectorAll(".category-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const category = e.target.dataset.category;
    fetchNews(category);
  });
});

// Button click fetch
document.getElementById("getNews").addEventListener("click", () => {
  const activeCategory = document.querySelector(".category-link.active")?.dataset.category || "general";
  fetchNews(activeCategory);
});
