// Mọi dòng giá phải đúng tên trường và kiểu dữ liệu trong contract/price.json.
import { readFileSync } from "node:fs";
import { prices } from "../server/prices.js";

const contract = JSON.parse(readFileSync(new URL("./price.json", import.meta.url), "utf8"));
const errors = [];
for (const row of prices) {
  for (const [field, type] of Object.entries(contract)) {
    if (typeof row[field] !== type) errors.push(`${row.id ?? "?"}: "${field}" phải là ${type}`);
  }
  for (const field of Object.keys(row)) {
    if (!(field in contract)) errors.push(`${row.id ?? "?"}: "${field}" không có trong contract`);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`contract: ${prices.length} dòng giá đều khớp`);
