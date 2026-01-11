"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initCalculator();
  initVideoFallback();
});

function roundWhole(n) {
  return Math.round(n);
}

function roundUpToNearest50(n) {
  return Math.ceil(n / 50) * 50;
}

function setText(selector, text) {
  const el = document.querySelector(selector);
  if (el) el.textContent = text;
}

function initCalculator() {
  const select = document.getElementById("servingsSelect");
  if (!select) return;

  const BASE_SERVINGS = 6;

  function onionTextForIngredients(servings) {
    if (servings >= 3 && servings <= 5) return "half medium yellow onion, finely chopped";
    if (servings >= 6 && servings <= 8) return "1 medium yellow onion, finely chopped";
    return "2 medium yellow onion, finely chopped";
  }

  function onionCountForChecklist(servings) {
    if (servings >= 9) return 2;
    return 1;
  }

  function update(servings) {
    const factor = servings / BASE_SERVINGS;

    const oilMl = 45;
    const butterG = 30;
    const garlicCloves = 6;
    const stockMl = 720;
    const sugarG = 12;
    const creamMl = 180;

    const baseTomatoGrams = 1600;
    const scaledTomatoGrams = baseTomatoGrams * factor;
    const roundedTomatoGrams = roundUpToNearest50(scaledTomatoGrams);
    const tomatoCansNeeded = Math.ceil(roundedTomatoGrams / 800);

    const sOil = roundWhole(oilMl * factor);
    const sButter = roundWhole(butterG * factor);
    const sGarlic = roundWhole(garlicCloves * factor);
    const sStock = roundWhole(stockMl * factor);
    const sSugar = roundWhole(sugarG * factor);
    const sCream = roundWhole(creamMl * factor);

    const basilMin = roundWhole(5 * factor);
    const basilMax = roundWhole(10 * factor);

    // Ingredients table
    setText('[data-ingredient="oil"]', `${sOil} ml extra-virgin olive oil`);
    setText('[data-ingredient="butter"]', `${sButter} g unsalted butter`);
    setText('[data-ingredient="onion"]', onionTextForIngredients(servings));
    setText('[data-ingredient="garlic"]', `${sGarlic} garlic cloves, minced`);
    setText(
      '[data-ingredient="tomatoes"]',
      `${tomatoCansNeeded} cans whole peeled tomatoes, 800 g each (total ${roundedTomatoGrams} g, including juice)`
    );
    setText('[data-ingredient="stock"]', `${sStock} ml water or chicken stock`);
    setText('[data-ingredient="sugar"]', `${sSugar} g granulated sugar (≈ 1 tablespoon)`);
    setText('[data-ingredient="pepper"]', `pepper, to taste`);
    setText('[data-ingredient="salt"]', `salt, to taste`);
    setText('[data-ingredient="cream"]', `${sCream} ml heavy cream`);
    setText('[data-ingredient="basil"]', `fresh basil, chopped (to taste, ${basilMin}–${basilMax} g)`);

    // Shopping checklist
    setText('[data-check="oil"]', `${sOil} ml extra-virgin olive oil`);
    setText('[data-check="butter"]', `${sButter} g unsalted butter`);

    const onionChecklistCount = onionCountForChecklist(servings);
    setText('[data-check="onion"]', `${onionChecklistCount} medium yellow onion`);

    setText('[data-check="garlic"]', `${sGarlic} garlic cloves`);
    setText('[data-check="tomatoes"]', `${tomatoCansNeeded} cans whole peeled tomatoes (800 g each)`);
    setText('[data-check="stock"]', `${sStock} ml chicken stock (or water)`);
    setText('[data-check="sugar"]', `${sSugar} g granulated sugar`);
    setText('[data-check="pepper"]', `pepper`);
    setText('[data-check="salt"]', `salt`);
    setText('[data-check="cream"]', `${sCream} ml heavy cream`);
    setText('[data-check="basil"]', `fresh basil`);
  }

  update(Number(select.value));
  select.addEventListener("change", () => update(Number(select.value)));
}

function initVideoFallback() {
  const iframe = document.getElementById("ytPlayer");
  const fallback = document.getElementById("videoFallback");
  if (!iframe || !fallback) return;

  let loaded = false;

  const timer = setTimeout(() => {
    if (!loaded) fallback.style.display = "block";
  }, 3500);

  iframe.addEventListener("load", () => {
    loaded = true;
    clearTimeout(timer);
    fallback.style.display = "none";
  });
}