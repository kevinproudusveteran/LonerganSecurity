/* Lonergan Security Solutions LLC — Shared Navigation & Contact Form Controls */

function setMenuState(isOpen) {
    var menu = document.getElementById("navMenu");
    var btn = document.getElementById("hamburgerBtn");
    if (!menu) return;
    menu.classList.toggle("open", isOpen);
    if (btn) {
        btn.classList.toggle("open", isOpen);
        btn.setAttribute("aria-expanded", String(isOpen));
    }
}

function toggleMenu() {
    var menu = document.getElementById("navMenu");
    if (!menu) return;
    setMenuState(!menu.classList.contains("open"));
}

document.addEventListener("click", function (event) {
    var menu = document.getElementById("navMenu");
    var btn = document.getElementById("hamburgerBtn");
    if (!menu || !menu.classList.contains("open")) return;
    var clickedInside = menu.contains(event.target) || (btn && btn.contains(event.target));
    if (!clickedInside) {
        setMenuState(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var menu = document.getElementById("navMenu");
    var btn = document.getElementById("hamburgerBtn");
    if (menu && menu.classList.contains("open")) {
        setMenuState(false);
        if (btn) btn.focus();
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
