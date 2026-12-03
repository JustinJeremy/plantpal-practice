console.log("PlantPal is growing!");

const plants = ["Aloe Vera", "Snake Plant", "Spider Plant", "Peace Lily", "Basil"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Aloe Vera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Spider Plant", moisture: 64 },
  { name: "Peace Lily", moisture: 28 },
  { name: "Basil", moisture: 12 }

];

// Fix: dry soil means moisture BELOW 30, so I changed > to <.
// Water the plant when moisture is below 30.
function needsWater(list) {
  return list.filter((plant) => plant.moisture  < 30);
}

console.log("Water these:", needsWater(readings).map((plant) => plant.name));