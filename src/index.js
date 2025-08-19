import database from "../database/database.json" with {type: "json"};

import TerminalController from "./TerminalController.js";
import Person from "./Person.js";

const STOP_TERM = "quit"
const default_language = "pt-BR"

const terminal = new TerminalController()
terminal.initializeTerminal(default_language, database)

async function mainLoop() {
  try {
    const answer = await terminal.question("Digite a nova pessoa: ex(1, carro,bike 5000 2021-05-04 2021-05-2020)\n")
    if (answer == STOP_TERM) {
      terminal.closeTerminal()
      console.log("End of Program");
      return
    }
    const newPerson = Person.getRecordFromString(answer)

    terminal.updateTable(newPerson.formattedLanguage(default_language))

    return mainLoop()
  } catch (error) {
    console.error("Invalid option", error.message);
    return mainLoop()
  }
}

await mainLoop()