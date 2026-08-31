import fs from "fs";

const inputPath = "./data/simulated-journey-events.json";
const outputPath = "./data/simulated-journey-events.csv";

const events = JSON.parse(
  fs.readFileSync(inputPath, "utf8")
);

const columns = [
  "event_id",
  "session_id",
  "event_name",
  "timestamp",
  "device_type",
  "page_path",
  "product_id",
  "product_name",
  "category",
  "price",
  "page_load_time",
  "cart_value",
  "cart_items",
  "order_value",
  "total_items",
];

function escapeCsv(value) {
  if (value === undefined || value === null) {
    return "";
  }

  const stringValue = String(value);

  if (
    stringValue.includes(",") ||
    stringValue.includes('"') ||
    stringValue.includes("\n")
  ) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
}

const rows = events.map((event) =>
  columns.map((column) =>
    escapeCsv(event[column])
  ).join(",")
);

const csv = [
  columns.join(","),
  ...rows,
].join("\n");

fs.writeFileSync(outputPath, csv);

console.log(
  `Created ${outputPath} with ${events.length} rows.`
);