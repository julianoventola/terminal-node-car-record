import { describe, it } from "mocha";
import { expect } from "chai";

import Person from "../src/Person.js";


describe('Person tests', () => {
  it('should return a person instance from a string', () => {
    const person = Person.getRecordFromString("2 Avião,bike 4000 2024-08-30 2025-06-30")
    const expected = {
      _id: '2',
      _vehicles: ['Avião', 'bike'],
      _kmTraveled: '4000',
      _from: '2024-08-30',
      _to: '2025-06-30'
    }

    expect(person).to.be.deep.equal(expected)
  });

  it('should formatatted values for "pt-BR"', () => {
    const language = "pt-BR"
    const person = new Person({
      id: '2',
      vehicles: ['Avião', 'bike'],
      kmTraveled: '4000',
      from: '2024-08-30',
      to: '2025-06-30'
    })
    const result = person.formattedLanguage(language)
    const expected = {
      id: 2,
      vehicles: 'Avião e bike',
      kmTraveled: '4.000 km',
      from: '30 de agosto de 2024',
      to: '30 de junho de 2025'
    }

    expect(result).to.be.deep.equal(expected)
  });

  it('should formatatted values for "en"', () => {
    const person = new Person({
      id: '2',
      vehicles: ['Avião', 'bike'],
      kmTraveled: '4000',
      from: '2024-08-30',
      to: '2025-06-30'
    })
    const result = person.formattedLanguage()
    const expected = {
      id: 2,
      vehicles: 'Avião and bike',
      kmTraveled: '4,000 km',
      from: 'August 30, 2024',
      to: 'June 30, 2025'
    }

    expect(result).to.be.deep.equal(expected)
  });
});