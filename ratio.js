// Same rounding as the app: water to 1 g, coffee to 0.5 g.
const [coffee, ratio, water] = ["coffee", "ratio", "water"].map((id) => document.getElementById(id));
const presets = document.querySelectorAll("[data-ratio]");
function update(changed) {
  const [c, r, w] = [coffee, ratio, water].map((field) => field.valueAsNumber);
  if (changed === water) coffee.value = w >= 0 && r > 0 ? Math.round(w / r * 2) / 2 : "";
  else water.value = c >= 0 && r > 0 ? Math.round(c * r) : "";
  for (const button of presets) button.setAttribute("aria-pressed", Number(button.dataset.ratio) === r);
}
for (const field of [coffee, ratio, water]) field.addEventListener("input", () => update(field));
for (const button of presets) button.addEventListener("click", () => { ratio.value = button.dataset.ratio; update(ratio); });
document.getElementById("ratio-form").addEventListener("submit", (event) => event.preventDefault());
update(ratio);
