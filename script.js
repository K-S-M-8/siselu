const stages = [
  "Siselu as a Child — full of wonder",
  "Siselu as a Teenager — learning and growing",
  "Siselu as an Adult — nurturing and healing",
  "Siselu as a Senior — wise and graceful",
  "Siselu as a Great Grandmother — the matriarch of generations"
];

let index = 0;
const lifeText = document.getElementById('lifeText');

setInterval(() => {
  lifeText.textContent = stages[index];
  index = (index + 1) % stages.length;
}, 6000);
