(function () {
  let activeAge = "all";
  let activeGoal = "all";
  let currentFiltered = [];

  function getAgeLabel(age) {
    if (age === "6-8") return "6–8 Bulan";
    if (age === "9-11") return "9–11 Bulan";
    if (age === "12+") return "12+ Bulan";
    return age;
  }

  function formatRecipeText(recipe) {
    return [
      `Menu MPASI: ${recipe.title}`,
      `Usia: ${getAgeLabel(recipe.age)} • Fokus: ${recipe.goalLabel}`,
      `Ide Racikan: ${recipe.desc}`,
      `— ParentingInsight`,
    ].join("\n");
  }

  function getFilteredRecipes() {
    const all = window.ParentingStorage
      ? window.ParentingStorage.getMpasiRecipes()
      : [];
    return all.filter((item) => {
      const matchAge = activeAge === "all" || item.age === activeAge;
      const matchGoal = activeGoal === "all" || item.goal === activeGoal;
      return matchAge && matchGoal;
    });
  }

  function renderRecipes() {
    const grid = document.getElementById("mpasiListGrid");
    const countLabel = document.getElementById("recipeCountLabel");
    currentFiltered = getFilteredRecipes();

    countLabel.textContent = `Menampilkan ${currentFiltered.length} ide menu`;

    if (currentFiltered.length === 0) {
      grid.classList.remove("mpasi-grid");
      grid.innerHTML = `
        <div class="mpasi-empty">
          Belum ada menu untuk kombinasi usia dan fokus ini. Coba ubah salah satu filter di atas.
        </div>
      `;
      return;
    }

    grid.classList.add("mpasi-grid");
    grid.innerHTML = currentFiltered
      .map(
        (recipe, idx) => `
        <article class="recipe-card">
          <div>
            <div class="recipe-badges">
              <span class="badge-age">${window.escapeHtml(getAgeLabel(recipe.age))}</span>
              <span class="badge-goal">${window.escapeHtml(recipe.goalLabel)}</span>
            </div>
            <h2>${window.escapeHtml(recipe.title)}</h2>
            <p class="recipe-desc">${window.escapeHtml(recipe.desc)}</p>
          </div>
          <div class="recipe-actions">
            <button type="button" class="btn-copy-menu" data-index="${idx}">
              <i class="fa-regular fa-copy"></i>
              <span>Salin Menu</span>
            </button>
          </div>
        </article>
      `,
      )
      .join("");

    grid.querySelectorAll(".btn-copy-menu").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index"));
        const item = currentFiltered[idx];
        if (item) {
          window.copyToClipboard(
            formatRecipeText(item),
            "Ide menu MPASI disalin!",
          );
        }
      });
    });
  }

  function pickRandomRecipe() {
    const pool =
      currentFiltered.length > 0
        ? currentFiltered
        : window.ParentingStorage
          ? window.ParentingStorage.getMpasiRecipes()
          : [];

    if (pool.length === 0) {
      window.showToast("Tidak ada menu untuk diacak.");
      return;
    }

    const randomIndex = Math.floor(Math.random() * pool.length);
    const chosen = pool[randomIndex];
    const box = document.getElementById("pickedRecipeBox");

    box.innerHTML = `
      <span class="picked-label"><i class="fa-solid fa-sparkles"></i> Pilihan Acak Hari Ini</span>
      <div class="recipe-badges">
        <span class="badge-age">${window.escapeHtml(getAgeLabel(chosen.age))}</span>
        <span class="badge-goal">${window.escapeHtml(chosen.goalLabel)}</span>
      </div>
      <h2>${window.escapeHtml(chosen.title)}</h2>
      <p class="recipe-desc" style="margin-bottom:10px;">${window.escapeHtml(chosen.desc)}</p>
      <div class="recipe-actions">
        <button type="button" id="copyPickedBtn" class="btn-copy-menu">
          <i class="fa-regular fa-copy"></i>
          <span>Salin Pilihan Ini</span>
        </button>
      </div>
    `;
    box.classList.remove("hidden");

    const copyBtn = document.getElementById("copyPickedBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        window.copyToClipboard(
          formatRecipeText(chosen),
          "Pilihan menu acak disalin!",
        );
      });
    }
  }

  function setupChips() {
    document.querySelectorAll("#ageChipGroup .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeAge = chip.getAttribute("data-age") || "all";
        document
          .querySelectorAll("#ageChipGroup .chip")
          .forEach((c) => c.classList.toggle("active", c === chip));
        document.getElementById("pickedRecipeBox").classList.add("hidden");
        renderRecipes();
      });
    });

    document.querySelectorAll("#goalChipGroup .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeGoal = chip.getAttribute("data-goal") || "all";
        document
          .querySelectorAll("#goalChipGroup .chip")
          .forEach((c) => c.classList.toggle("active", c === chip));
        document.getElementById("pickedRecipeBox").classList.add("hidden");
        renderRecipes();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.initGlobalHub({
      pageTitle: "Ide Menu MPASI — ParentingInsight",
      activeKey: "mpasi",
      brandName: "ParentingInsight",
      tagline: "Sahabat Bunda & Ayah",
      subTagline: "Teman bertumbuh si Kecil tanpa drama",
      igHandle: "@parenting.bunda",
      igUrl: "https://instagram.com",
      showIgBanner: false,
    });

    setupChips();
    renderRecipes();

    const randomBtn = document.getElementById("randomRecipeBtn");
    if (randomBtn) {
      randomBtn.addEventListener("click", pickRandomRecipe);
    }
  });
})();
