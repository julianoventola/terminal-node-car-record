export default class Person {
  constructor({ id, vehicles, kmTraveled, from, to }) {
    this._id = id
    this._vehicles = vehicles
    this._kmTraveled = kmTraveled
    this._from = from
    this._to = to
  }

  formattedLanguage(language = "en") {
    const dateFromString = (date) => {
      const [year, month, day] = date.split("-").map(Number)
      return new Date(year, (month - 1), day)
    }

    return {
      id: Number(this._id),
      vehicles: new Intl.ListFormat(
        language,
        { style: "long", type: "conjunction" }
      ).format(this._vehicles),
      kmTraveled: new Intl.NumberFormat(language, { style: "unit", unit: "kilometer" })
        .format(this._kmTraveled),
      from: new Intl.DateTimeFormat(language, { month: "long", day: "2-digit", year: "numeric" })
        .format(dateFromString(this._from)),
      to: new Intl.DateTimeFormat(language, { month: "long", day: "2-digit", year: "numeric" })
        .format(dateFromString(this._to)),

    }
  }

  static getRecordFromString(text) {
    const [id, vehicles, kmTraveled, from, to] = text.split(" ")
    const person = new Person({ id, vehicles: vehicles.split(","), kmTraveled, from, to })
    return person
  }

}