// Input focus animation
const searchInput = document.querySelector("main input");

searchInput.addEventListener("focus", () => {
    searchInput.style.boxShadow = "0 8px 20px rgba(226, 55, 68, 0.5)";
});

searchInput.addEventListener("blur", () => {
    searchInput.style.boxShadow = "none";
});

// Simple typing placeholder animation
const placeholders = [
    "Search for restaurant or cuisine",
    "Search for pizza, burger, biryani",
    "Search for your favorite dish"
];

let index = 0;

setInterval(() => {
    searchInput.placeholder = placeholders[index];
    index = (index + 1) % placeholders.length;
}, 3000);

// Header hover animation
const menuItems = document.querySelectorAll("header ul li");

menuItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.style.opacity = "0.8";
    });

    item.addEventListener("mouseleave", () => {
        item.style.opacity = "1";
    });
});
