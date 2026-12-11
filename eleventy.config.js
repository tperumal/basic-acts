// Letter grades, best first. Used to sort and to pick tile text color.
const GRADES = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F"];

// Tile colors, in order. Each review gets the next one unless it sets `color`.
const TILES = [
  { bg: "#3a5bff", fg: "#ffffff" },
  { bg: "#ffd23f", fg: "#141414" },
  { bg: "#1f9d6b", fg: "#ffffff" },
  { bg: "#ff8ac2", fg: "#141414" },
  { bg: "#ff5a1f", fg: "#141414" },
  { bg: "#141414", fg: "#f4efe6" },
];

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");

  const byDate = (a, b) => b.date - a.date;
  const live = (item) => !item.data.draft;

  eleventyConfig.addCollection("reviews", (api) =>
    api.getFilteredByGlob("src/reviews/*.md").filter(live).sort(byDate)
  );
  eleventyConfig.addCollection("films", (api) =>
    api.getFilteredByGlob("src/films/*.md").filter(live).sort(byDate)
  );
  eleventyConfig.addCollection("writing", (api) =>
    api.getFilteredByGlob("src/writing/*.md").filter(live).sort(byDate)
  );

  // Normalise "A–" (en dash) and "A−" (minus) to "A-".
  const cleanGrade = (g) => String(g ?? "").trim().replace(/[–—−]/g, "-").toUpperCase();
  eleventyConfig.addFilter("grade", (g) => cleanGrade(g).replace("-", "–"));
  eleventyConfig.addFilter("gradeRank", (g) => {
    const i = GRADES.indexOf(cleanGrade(g));
    return i === -1 ? GRADES.length : i;
  });

  eleventyConfig.addFilter("tile", (index, color) => {
    if (color) return { bg: color, fg: "#141414" };
    return TILES[index % TILES.length];
  });

  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
