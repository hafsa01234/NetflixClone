window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        nav.style.backgroundColor = "#111";
    } else {
        nav.style.backgroundColor = "transparent";
    }
});
const searchInput = document.getElementById("searchInput");
const posters = document.querySelectorAll(".row_poster");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    posters.forEach(poster => {
        const altText = poster.alt.toLowerCase();
        poster.style.display = altText.includes(value) ? "block" : "none";
    });
});
