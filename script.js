// MOBİL MENÜ
const menuButton = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
        nav.classList.toggle("show");

        menuButton.textContent = nav.classList.contains("show")
            ? "✕"
            : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("show");
            menuButton.textContent = "☰";
        });
    });
}


// ARAMA VE KATEGORİ SİSTEMİ
const categories = document.querySelectorAll(".category");
const searchInput = document.getElementById("searchInput");
const gameCards = document.querySelectorAll(".game-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterGames() {
    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let visibleCount = 0;

    gameCards.forEach(card => {
        const name = (card.dataset.name || "").toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = name.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (noResults) {
        noResults.style.display =
            visibleCount === 0 ? "block" : "none";
    }
}


// KATEGORİ BUTONLARI
categories.forEach(button => {
    button.addEventListener("click", () => {
        categories.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category || "all";

        filterGames();
    });
});


// ARAMA KUTUSU
if (searchInput) {
    searchInput.addEventListener("input", filterGames);
}


// OYUN SAYFALARI
const gamePages = {
    "fruit-merge": "games/fruit-merge.html",
    "door-blox": "games/door-blox.html",
    "sky-ramp-fury": "games/sky-ramp-fury.html",
    "get-10-ultimate": "games/get-10-ultimate.html"
};


// OYUN AÇMA FONKSİYONU
function openGame(game) {
    if (gamePages[game]) {
        window.location.href = gamePages[game];
    } else {
        console.error("Oyun bulunamadı:", game);
    }
}


// OYUN BUTONLARI
document.querySelectorAll("[data-game]").forEach(button => {
    button.addEventListener("click", () => {
        openGame(button.dataset.game);
    });
});


// SAYFA İLK AÇILDIĞINDA FİLTRELEME
filterGames();
