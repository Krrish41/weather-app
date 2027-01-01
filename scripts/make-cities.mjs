// Writes cities.js: every city with 150,000 people or more, and every capital, from GeoNames (CC BY 4.0).
// Download cities15000.zip and admin1CodesASCII.txt from https://download.geonames.org/export/dump/ first.
//   node scripts/make-cities.mjs <cities15000.txt> <admin1CodesASCII.txt>
import { readFileSync, writeFileSync } from "node:fs";

const [citiesFile, regionsFile] = process.argv.slice(2);
const readRows = (file) => readFileSync(file, "utf8").trim().split("\n").map((line) => line.split("\t"));

const regions = new Map(readRows(regionsFile).map(([code, name]) => [code, name]));
const cities = readRows(citiesFile)
    .map((row) => ({
        id: row[0], name: row[1], latitude: row[4], longitude: row[5], kind: row[7], country: row[8],
        region: regions.get(`${row[8]}.${row[10]}`) ?? "", population: Number(row[14]),
    }))
    // PPLX is a part of a city, and the other two are places that nobody lives in any more.
    .filter(({ kind, population }) => !["PPLX", "PPLH", "PPLW"].includes(kind) && (population >= 150_000 || kind === "PPLC"))
    .sort((a, b) => b.population - a.population);

const lines = cities.map(({ id, name, region, country, latitude, longitude, population, kind }) =>
    [id, name, region, country, Number(latitude).toFixed(2), Number(longitude).toFixed(2), Math.round(population / 1000), kind === "PPLC" ? "1" : ""].join("|"));

writeFileSync(new URL("../cities.js", import.meta.url), `// Large cities and capitals from GeoNames, https://www.geonames.org/, under CC BY 4.0. Made by scripts/make-cities.mjs.
// id|name|region|country|latitude|longitude|people in thousands|1 for a capital
const CITY_LINES = \`
${lines.join("\n")}
\`;
if (typeof module !== "undefined") {
    module.exports = { CITY_LINES };
}
`);
console.log(`${lines.length} cities`);
