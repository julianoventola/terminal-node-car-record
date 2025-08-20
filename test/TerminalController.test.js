import { describe, it } from "mocha";
import { expect } from "chai";
import { createSandbox } from "sinon";

import TerminalController from "../src/TerminalController.js";
import Person from "../src/Person.js";

let sandbox = {}
let database = []
let terminal = {}

const default_language = "pt-BR"

describe('TerminalController tests', () => {
  beforeEach(() => {
    database =[]
    terminal = new TerminalController()
    sandbox = createSandbox()
    database.push({
      id: 1,
      vehicles: ["Motocicleta", "Carro", "Caminhão"],
      kmTraveled: 10000,
      from: "2020-01-01",
      to: "2020-11-26"
    })
  });

  afterEach(() => {
    sandbox.restore()
  });

  it('should return an instance of Terminal Controller', () => {
    terminal.initializeTerminal(default_language, database)
    expect(terminal).to.be.instanceOf(TerminalController)
  });

  it('should output the question', () => {
    const terminal = new TerminalController()
    terminal.initializeTerminal(default_language, database)

    sandbox.spy(
      terminal,
      terminal.question.name
    )

    terminal.question("Random text")

    expect(terminal.question.calledOnce).to.be.ok
  });

  it('should output nothing', () => {
    const terminal = new TerminalController()
    terminal.initializeTerminal(default_language, database)

    sandbox.spy(
      terminal,
      terminal.question.name
    )

    terminal.question()

    expect(terminal.question.calledOnce).to.be.ok
  });

  it('should update table', () => {
    const terminal = new TerminalController()
    terminal.initializeTerminal(default_language, database)

    const newPerson = Person.getRecordFromString("2 Avião,bike 4000 2024-08-30 2025-06-30")
    terminal.updateTable(newPerson.formattedLanguage(default_language))

    terminal.closeTerminal()
    expect(terminal.data.length).to.be.equal(2)
  });
});