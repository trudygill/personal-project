// Add "st", "nd", "rd", or "th" onto a day number (like 1 -> 1st, 2 -> 2nd)
function getOrdinalSuffix(dayNumber) {
    if (dayNumber >= 11 && dayNumber <= 13) {
        return "th";
    }

    const lastDigit = dayNumber % 10;

    if (lastDigit === 1) return "st";
    if (lastDigit === 2) return "nd";
    if (lastDigit === 3) return "rd";
    return "th";
}

function showDayMonthTime() {
    const output = document.getElementById("time-greeting");
    if (!output) return;

    function updateClock() {
        const now = new Date();

        const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
        const month = now.toLocaleDateString("en-US", { month: "long" });
        const dayNumber = now.getDate();
        const year = now.getFullYear();
        const time = now.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit"
        });

        const formattedDate = weekday + ", " + month + " " + dayNumber + getOrdinalSuffix(dayNumber) + ", " + year;
        output.textContent = formattedDate + " · " + time;
    }

    // Run once right away so there isn't a 1-second delay when the page loads
    updateClock();

    // Update every 1000 milliseconds (1 second)
    setInterval(updateClock, 1000);
}

showDayMonthTime();


function setupThemeToggle() {
    const toggleInput = document.getElementById("theme-toggle");
    const toggleLabel = document.querySelector(".switch-label");
    if (!toggleInput) return;

    toggleInput.addEventListener("change", function () {
        if (toggleInput.checked) {
            document.body.classList.add("dark-mode");
            if (toggleLabel) toggleLabel.textContent = "Dark On";
        } else {
            document.body.classList.remove("dark-mode");
            if (toggleLabel) toggleLabel.textContent = "Dark Mode";
        }
    });
}

setupThemeToggle();

function setupBoldHover() {
    const boldItems = document.querySelectorAll("strong, b");

    boldItems.forEach(function (item) {
        item.addEventListener("mouseover", function () {
            item.style.backgroundColor = "#ffe57f";
            item.style.color = "#222222";
            item.style.padding = "1px 4px";
            item.style.borderRadius = "3px";
        });

        item.addEventListener("mouseout", function () {
            item.style.backgroundColor = "";
            item.style.color = "";
            item.style.padding = "";
            item.style.borderRadius = "";
        });
    });
}

setupBoldHover();


function setupImageZoom() {
    const images = document.querySelectorAll(".portfolio-grid .project img");

    images.forEach(function (img) {
        img.addEventListener("click", function () {
            img.classList.toggle("is-zoomed");
        });
    });
}

setupImageZoom();

function setupMobileMenu() {
    const menuBtn = document.getElementById("menu-toggle");
    const navList = document.querySelector("nav ul");
    if (!menuBtn || !navList) return;

    menuBtn.addEventListener("click", function () {
        navList.classList.toggle("open");
    });

    navList.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navList.classList.remove("open");
        });
    });
}

setupMobileMenu();