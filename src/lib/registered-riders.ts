import { createServerFn } from "@tanstack/react-start";

export type RegisteredRider = {
  name: string;
  category: string;
  country: string;
  club: string;
};

const csvUrl =
  "https://docs.google.com/spreadsheets/d/1TWvdoRbQ6b9aCvHGk7BLbWyOyS5AXdIVjJt0YK-tHJI/gviz/tq?tqx=out%3Acsv&gid=0&tq=select%20C%2CH%2CI%2CJ";

function parseCsv(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];

    if (character === '"') {
      if (quoted && csv[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && csv[index + 1] === "\n") index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((record) => record.some((value) => value.trim().length > 0));
}

function normalizeHeader(value: string) {
  return value
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("ro")
    .replace(/\s+/g, " ");
}

function findColumn(headers: string[], names: string[]) {
  const normalizedHeaders = headers.map(normalizeHeader);
  return normalizedHeaders.findIndex((header) => names.includes(header));
}

export const getRegisteredRiders = createServerFn({ method: "GET" }).handler(
  async (): Promise<RegisteredRider[]> => {
    const response = await fetch(csvUrl, {
      headers: { Accept: "text/csv" },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Google Sheets returned HTTP ${response.status}`);
    }

    const records = parseCsv(await response.text());
    const headers = records[0];

    if (!headers) {
      throw new Error("The published rider list is empty.");
    }

    const nameColumn = findColumn(headers, ["nume si prenume", "nume"]);
    const categoryColumn = findColumn(headers, ["clasa de participare", "categorie"]);
    const countryColumn = findColumn(headers, ["tara"]);
    const clubColumn = findColumn(headers, ["club sportiv", "club", "echipa"]);

    if (nameColumn < 0 || categoryColumn < 0) {
      throw new Error("The published rider list is missing its name or class column.");
    }

    return records.slice(1).flatMap((record) => {
      const name = record[nameColumn]?.trim() ?? "";
      if (!name) return [];

      return [
        {
          name,
          category: record[categoryColumn]?.trim() ?? "",
          country: countryColumn < 0 ? "" : record[countryColumn]?.trim() ?? "",
          club: clubColumn < 0 ? "" : record[clubColumn]?.trim() ?? "",
        },
      ];
    });
  },
);
