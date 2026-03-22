let count = localStorage.getItem("page_hits") || 0;
count = parseInt(count, 10) + 1;
localStorage.setItem("page_hits", count);

const hitCounterEl = document.getElementById("hitCounter");
if (hitCounterEl) {
  hitCounterEl.textContent = `Page Visits: ${count}`;
}