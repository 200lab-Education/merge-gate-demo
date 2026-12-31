import assert from "node:assert/strict";
import { test } from "node:test";
import { prices } from "../server/prices.js";
import { label } from "./label.js";

test("hiện tên và giá có dấu chấm", () => {
  assert.equal(label(prices[1]), "Vở kẻ ngang: 12.000 đ");
});
