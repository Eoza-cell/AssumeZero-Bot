const regions = [];
const regionPrefixes = ["Greater", "The", "Wild", "Holy", "Ancient", "New", "Dark", "Sun", "Moon", "Star", "Shadow", "Crystal", "Iron", "Gold", "Silver", "Emerald", "Azure", "Crimson", "Frozen", "Burning", "Whispering", "Silent", "Hidden", "Lost", "High", "Low", "Eastern", "Western", "Northern", "Southern", "Central"];
const regionNouns = ["Kingdom", "Empire", "Wastes", "Forest", "Mountains", "Plains", "Islands", "Coast", "Valley", "Desert", "Ocean", "Sea", "Marsh", "Canyon", "Peaks", "Tundra", "Jungle", "Steppes", "Reaches", "Dominion", "Territory", "Realm", "Lands", "Woods", "Hills", "Plateau", "Expanse", "Bay", "Archipelago", "Peninsula"];

const cityPrefixes = ["Port", "Old", "Fort", "Saint", "Mount", "Glen", "River", "Lake", "Snow", "Ash", "Oak", "Pine", "Stone", "Wind", "Dust", "Black", "White", "Blue", "Red", "Green", "Deep", "High", "Bright", "Dark", "Cold", "Warm", "Great", "Little", "Bridge", "Kings"];
const citySuffixes = ["ville", "burg", "ton", "ford", "field", "port", "land", "stead", "wood", "dale", "hurst", "cliff", "mount", "mouth", "wick", "worth", "by", "thorp", "ster", "gate"];

function generateName(prefixes, nouns) {
    const p = prefixes[Math.floor(Math.random() * prefixes.length)];
    const n = nouns[Math.floor(Math.random() * nouns.length)];
    return `${p} ${n}`;
}

function generateCityName() {
    const p = cityPrefixes[Math.floor(Math.random() * cityPrefixes.length)];
    const s = citySuffixes[Math.floor(Math.random() * citySuffixes.length)];
    return `${p}${s}`;
}

const usedRegionNames = new Set();
const usedCityNames = new Set();

for (let i = 0; i < 100; i++) {
    let regionName = generateName(regionPrefixes, regionNouns);
    while (usedRegionNames.has(regionName)) {
        regionName = generateName(regionPrefixes, regionNouns) + " " + (i + 1);
    }
    usedRegionNames.add(regionName);

    const region = {
        name: regionName,
        cities: [],
        description: `The ${regionName} is a vast and varied region known for its unique culture and geography.`
    };

    for (let j = 0; j < 10; j++) {
        let cityName = generateCityName();
        while (usedCityNames.has(cityName)) {
            cityName = generateCityName() + " " + (j + 1);
        }
        usedCityNames.add(cityName);

        region.cities.push({
            name: cityName,
            description: `The city of ${cityName} is a bustling hub of activity in the heart of ${regionName}.`,
            imageKeyword: `fantasy city ${cityName}`
        });
    }
    regions.push(region);
}

module.exports = { regions };
