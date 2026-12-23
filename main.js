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

function setDropdownState(isOpen) {
    var dropdown = document.getElementById("servicesDropdown");
    var trigger = document.getElementById("servicesDropdownBtn");
    if (!dropdown) return;
    dropdown.classList.toggle("open", isOpen);
    if (trigger) {
        trigger.setAttribute("aria-expanded", String(isOpen));
    }
}

function toggleServicesDropdown(event) {
    if (event) event.preventDefault();
    var dropdown = document.getElementById("servicesDropdown");
    if (!dropdown) return;
    setDropdownState(!dropdown.classList.contains("open"));
}

document.addEventListener("click", function (event) {
    var menu = document.getElementById("navMenu");
    var btn = document.getElementById("hamburgerBtn");
    if (menu && menu.classList.contains("open")) {
        var clickedMenu = menu.contains(event.target) || (btn && btn.contains(event.target));
        if (!clickedMenu) {
            setMenuState(false);
        }
    }

    var dropdown = document.getElementById("servicesDropdown");
    if (dropdown && dropdown.classList.contains("open")) {
        if (!dropdown.contains(event.target)) {
            setDropdownState(false);
        }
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
    var dropdown = document.getElementById("servicesDropdown");
    var trigger = document.getElementById("servicesDropdownBtn");
    if (dropdown && dropdown.classList.contains("open")) {
        setDropdownState(false);
        if (trigger) trigger.focus();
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
