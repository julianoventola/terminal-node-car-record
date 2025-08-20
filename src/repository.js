import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

export const save = async (data) => {
  const databaseFile = join(import.meta.dirname, "..", "database", "database.json")
  const currentData = JSON.parse((await readFile(databaseFile)))
  const serializedData = serializeData(data)
  currentData.push(serializedData)
  await writeFile(databaseFile, JSON.stringify(currentData))
}

function serializeData(data) {
  return {
    id: data._id,
    vehicles: data._vehicles,
    kmTraveled: data._kmTraveled,
    from: data._from,
    to: data._to
  }
}