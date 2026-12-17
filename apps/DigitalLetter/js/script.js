const envelopeScreen = document["querySelector"]("#envelopeScreen");
const readingScreen = document["querySelector"]("#readingScreen");
const envelopeButton = document["querySelector"]("#openEnvelope");
const pages = Array["from"](document["querySelectorAll"](".page-content"));
const pageCount = document["querySelector"]("#pageCount");
const previousButton = document["querySelector"]("#previousPage");
const nextButton = document["querySelector"]("#nextPage");
const readAgainButton = document["querySelector"]("#readAgain");
const musicToggle = document["querySelector"]("#musicToggle");
const musicLabel = musicToggle["querySelector"](".music-label");
const music = document["querySelector"]("#backgroundMusic");

let currentPage = 0;
let isOpening = false;

function showPage(nextIndex) {
  if (nextIndex < 0 || nextIndex >= pages["length"] || nextIndex === currentPage) {
    return;
  }

  const oldPage = pages[currentPage];

  oldPage["classList"]["remove"]("is-active");
  oldPage["classList"]["add"]("is-leaving");

  currentPage = nextIndex;

  const newPage = pages[currentPage];

  newPage["classList"]["remove"]("is-leaving");
  newPage["classList"]["add"]("is-active");

  pageCount["textContent"] = `PAGE ${currentPage + 1} OF ${pages["length"]}`;
  previousButton["disabled"] = currentPage === 0;
  nextButton["hidden"] = currentPage === pages["length"] - 1;
  readAgainButton["hidden"] = currentPage !== pages["length"] - 1;

  window["setTimeout"](() => {
    oldPage["classList"]["remove"]("is-leaving");
  }, 450);
}

function openLetter() {
  if (isOpening) return;

  isOpening = true;

  envelopeButton["classList"]["add"]("is-open");
  envelopeScreen["classList"]["add"]("is-opening");

  window["setTimeout"](() => {
    envelopeScreen["hidden"] = true;
    readingScreen["hidden"] = false;
    pages["forEach"]((page, index) => {
      page["classList"]["toggle"]("is-active", index === 0);
    });

    currentPage = 0;
    updateNavigation();
  }, 1250);
}

function updateNavigation() {
  pageCount["textContent"] = `PAGE ${currentPage + 1} OF ${pages["length"]}`;
  previousButton["disabled"] = currentPage === 0;
  nextButton["hidden"] = currentPage === pages["length"] - 1;
  readAgainButton["hidden"] = currentPage !== pages["length"] - 1;
}

function toggleMusic() {
  if (music["paused"]) {
    const playRequest = music["play"]();
    if (playRequest && typeof playRequest["then"] === "function") {
      playRequest["then"](() => {
        musicToggle["setAttribute"]("aria-pressed", "true");
        musicToggle["setAttribute"]("aria-label", "Pause background music");
        musicLabel["textContent"] = "Music on";
      })["catch"](() => {
        musicLabel["textContent"] = "Add MP3 file";
      });
    }
  } else {
    music["pause"]();
    musicToggle["setAttribute"]("aria-pressed", "false");
    musicToggle["setAttribute"]("aria-label", "Play background music");
    musicLabel["textContent"] = "Music off";
  }
}

envelopeButton["addEventListener"]("click", openLetter);
previousButton["addEventListener"]("click", () => showPage(currentPage - 1));
nextButton["addEventListener"]("click", () => showPage(currentPage + 1));
readAgainButton["addEventListener"]("click", () => showPage(0));
musicToggle["addEventListener"]("click", toggleMusic);

music["addEventListener"]("ended", () => {
  musicToggle["setAttribute"]("aria-pressed", "false");
  musicLabel["textContent"] = "Music off";
});

pages["forEach"]((page, index) => {
  page["classList"]["toggle"]("is-active", index === 0);
});

updateNavigation();
