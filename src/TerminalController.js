import chalk from "chalk";
import readline from "node:readline";
import draftlog from "draftlog";
import chalkTable from "chalk-table";

import Person from "./Person.js";

export default class TerminalController {
  constructor() {
    this.print = {}
    this.data = []
  }

  initializeTerminal(language, database) {
    draftlog(console).addLineListener(process.stdin)
    this.terminal = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    })
    this.intializeTable(language, database)
  }

  intializeTable(language, database) {
    const data = database.map(item => new Person(item).formattedLanguage(language))
    const table = chalkTable(this.getTableOptions(), data)
    this.print = console.draft(table)
    this.data = data
  }

  updateTable(item){
    this.data.push(item)
    this.print(chalkTable(this.getTableOptions(), this.data))
  }

  closeTerminal() {
    this.terminal.close()
  }

  question(message = "") {
    return new Promise(resolve => this.terminal.question(message, resolve))
  }

  getTableOptions() {
    return {
      leftPad: 2,
      columns: [
        { field: "id", name: chalk.cyan("Id") },
        { field: "vehicles", name: chalk.magenta("Vehicles") },
        { field: "kmTraveled", name: chalk.magenta("Km Traveled") },
        { field: "from", name: chalk.magenta("From") },
        { field: "to", name: chalk.magenta("To") },
      ]
    }
  }
}