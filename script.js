// ======================================
// SELECTION ELEMENTS
// ======================================

const skillLists = document.querySelectorAll(".skills");
const globalPercentageText = document.getElementById("global-percentage");
const globalProgressFill = document.getElementById("global-progress-fill");
const themeToggle = document.getElementById("theme-toggle");

// ======================================
// LOCAL STORAGE — PROGRESSION
// ======================================

function saveProgress() {
    const data = [];

    skillLists.forEach(list => {
        const checkboxes = list.querySelectorAll("input[type='checkbox']");
        const states = [];

        checkboxes.forEach(box => {
            states.push(box.checked);
        });

        data.push(states);
    });

    localStorage.setItem("figmaCourseProgress", JSON.stringify(data));
}

function loadProgress() {
    const saved = localStorage.getItem("figmaCourseProgress");
    if (!saved) return;

    const data = JSON.parse(saved);

    skillLists.forEach((list, index) => {
        const checkboxes = list.querySelectorAll("input[type='checkbox']");
        if (data[index]) {
            checkboxes.forEach((box, i) => {
                box.checked = data[index][i];
            });
        }
    });
}

// ======================================
// UPDATE PROGRESSION NIVEAU
// ======================================

function updateLevelProgress(skillList) {

    const checkboxes = skillList.querySelectorAll("input[type='checkbox']");
    const checked = skillList.querySelectorAll("input[type='checkbox']:checked");

    const total = checkboxes.length;
    const completed = checked.length;
    const percentage = Math.round((completed / total) * 100);

    const section = skillList.closest("section");
    const percentageText = section.querySelector(".percentage");
    const progressFill = section.querySelector(".progress-fill");
    const status = section.querySelector(".level-status");

    percentageText.textContent = percentage + "%";
    progressFill.style.width = percentage + "%";

    if (percentage === 100) {
        progressFill.classList.add("complete");
        status.textContent = "🎉 Niveau validé !";
        status.classList.add("level-complete");
    } else {
        progressFill.classList.remove("complete");
        status.textContent = "";
        status.classList.remove("level-complete");
    }
}

// ======================================
// UPDATE PROGRESSION GLOBALE
// ======================================

function updateGlobalProgress() {

    let totalSkills = 0;
    let totalCompleted = 0;

    skillLists.forEach(list => {
        const checkboxes = list.querySelectorAll("input[type='checkbox']");
        const checked = list.querySelectorAll("input[type='checkbox']:checked");

        totalSkills += checkboxes.length;
        totalCompleted += checked.length;
    });

    const globalPercentage = Math.round((totalCompleted / totalSkills) * 100);

    globalPercentageText.textContent = globalPercentage + "%";
    globalProgressFill.style.width = globalPercentage + "%";
}

// ======================================
// SYSTEME VERROUILLAGE NIVEAUX
// ======================================

function updateLevelLocking() {

    const sections = document.querySelectorAll("main section");

    sections.forEach((section, index) => {

        if (index === 0) {
            section.classList.remove("locked");
            return;
        }

        const previousSection = sections[index - 1];
        const previousPercentage = previousSection
            .querySelector(".percentage")
            .textContent;

        if (previousPercentage === "100%") {
            section.classList.remove("locked");
        } else {
            section.classList.add("locked");
        }
    });
}

// ======================================
// THEME DARK MODE
// ======================================

function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Mode clair";
    }
}

function saveTheme(theme) {
    localStorage.setItem("theme", theme);
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        saveTheme("dark");
        themeToggle.textContent = "☀️ Mode clair";
    } else {
        saveTheme("light");
        themeToggle.textContent = "🌙 Mode sombre";
    }
});

// ======================================
// INITIALISATION
// ======================================

loadProgress();
loadTheme();

skillLists.forEach(list => {

    const checkboxes = list.querySelectorAll("input[type='checkbox']");

    checkboxes.forEach(box => {
        box.addEventListener("change", () => {
            updateLevelProgress(list);
            updateGlobalProgress();
            updateLevelLocking();
            saveProgress();
        });
    });

    updateLevelProgress(list);
});

updateGlobalProgress();
updateLevelLocking();