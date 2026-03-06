document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const sections = document.querySelectorAll(".section");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const value = input.value.toLowerCase().trim();
  if (!value) return;

  for (let section of sections) {
    if (section.textContent.toLowerCase().includes(value)) {
      section.scrollIntoView({ behavior: "smooth" });
      break; // أول نتيجة بس
    }
  }
});