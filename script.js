
// Mobil menü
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

// Arama ve kategori sistemi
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

// Kategori butonları
categories.forEach(button => {
    button.addEventListener("click", () => {
        categories.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterGames();
    });
});

// Arama kutusu
if (searchInput) {
    searchInput.addEventListener("input", filterGames);
}

// Oyun sayfaları
function openGame(game) {
    const games = {
        snake: "games/snake.html",
        "2048": "games/2048.html",
        zombie: "games/zombie.html",
        "door-blox": "games/door-blox.html",
        "fruit-merge": "games/fruit-merge.html"
        
    };

    if (games[game]) {
        window.location.href = games[game];
    } else {
        alert("Bu oyun henüz eklenmedi. Yakında DarkPlay'de!");
    }
}

// Oyun butonları
document.querySelectorAll("[data-game]").forEach(button => {
    button.addEventListener("click", () => {
        openGame(button.dataset.game);
    });
});
