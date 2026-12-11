// Click a column header to sort the reviews table. Click again to flip the order.
document.querySelectorAll("table[data-sortable]").forEach((table) => {
  const body = table.tBodies[0];
  const buttons = table.querySelectorAll("thead button");
  const numeric = new Set(["year", "grade"]);
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const wasAsc = btn.getAttribute("aria-sort") === "ascending";
      // Grades rank best-first (A+ = 0), so "ascending" shows the best at the top.
      const asc = btn.hasAttribute("aria-sort") ? !wasAsc : key !== "date" && key !== "year";
      buttons.forEach((b) => b.removeAttribute("aria-sort"));
      btn.setAttribute("aria-sort", asc ? "ascending" : "descending");
      const rows = [...body.rows];
      rows.sort((a, b) => {
        let x = a.dataset[key], y = b.dataset[key];
        if (numeric.has(key)) { x = Number(x); y = Number(y); }
        const c = x < y ? -1 : x > y ? 1 : 0;
        return asc ? c : -c;
      });
      rows.forEach((r) => body.appendChild(r));
    });
  });
});
