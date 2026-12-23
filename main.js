/* Lonergan Security Solutions LLC — Shared Navigation & Contact Form Controls */

function toggleMenu() {
    var menu = document.getElementById("navMenu");
    var btn = document.getElementById("hamburgerBtn");
    if (!menu) return;
    var isOpen = menu.classList.toggle("open");
    if (btn) {
        btn.setAttribute("aria-expanded", String(isOpen));
    }
}

document.addEventListener("click", function (event) {
    var menu = document.getElementById("navMenu");
    var btn = document.getElementById("hamburgerBtn");
    if (!menu || !menu.classList.contains("open")) return;
    var wrapper = menu.closest(".hamburger-wrapper");
    if (wrapper && !wrapper.contains(event.target)) {
        menu.classList.remove("open");
        if (btn) btn.setAttribute("aria-expanded", "false");
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var menu = document.getElementById("navMenu");
    var btn = document.getElementById("hamburgerBtn");
    if (menu && menu.classList.contains("open")) {
        menu.classList.remove("open");
        if (btn) {
            btn.setAttribute("aria-expanded", "false");
            btn.focus();
        }
    }
});

function toggleService(btn, service) {
    var isActive = btn.classList.toggle("active");
    btn.setAttribute("aria-pressed", String(isActive));
    var box = document.getElementById("matter-box");
    if (!box) return;
    var line = "- " + service + "\n";
    if (isActive) {
        if (box.value.indexOf(line) === -1) {
            box.value += line;
        }
    } else {
        box.value = box.value.replace(line, "");
    }
}
