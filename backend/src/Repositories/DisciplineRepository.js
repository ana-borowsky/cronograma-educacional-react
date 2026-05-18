import { db } from "../db.js"
import DisciplineModel from "../Models/DisciplineModel.js"

class DisciplineRepository {

  async insert(disciplineModel) {
    try {
      await db.beginTransaction()

      const [result] = await db.query(
        "INSERT INTO discipline (name, color, project, classroom, weight, idUser) VALUES (?,?,?,?,?,?)",
        [disciplineModel.name, disciplineModel.color, disciplineModel.project,
         disciplineModel.classroom, disciplineModel.weight, disciplineModel.idUser]
      )
      const idDiscipline = result.insertId

      await this._insertSchedules(db, idDiscipline, disciplineModel.schedules)

      await db.commit()
      return { ...result, insertId: idDiscipline }
    } catch (err) {
      await db.rollback()
      throw err
    }
  }

  async update(disciplineModel) {
    try {
      await db.beginTransaction()

      const [result] = await db.query(
        "UPDATE discipline SET name=?, color=?, project=?, classroom=?, weight=? WHERE idDiscipline=?",
        [disciplineModel.name, disciplineModel.color, disciplineModel.project,
         disciplineModel.classroom, disciplineModel.weight, disciplineModel.idDiscipline]
      )

      await db.query("DELETE FROM discipline_schedule WHERE idDiscipline=?", [disciplineModel.idDiscipline])
      await this._insertSchedules(db, disciplineModel.idDiscipline, disciplineModel.schedules)

      await db.commit()
      return result
    } catch (err) {
      await db.rollback()
      throw err
    }
  }

  async delete(idDiscipline) {
    const [result] = await db.query("DELETE FROM discipline WHERE idDiscipline=?", [idDiscipline])
    return result
  }

  async getAll(idUser) {
    const [rows] = await db.query(
      `SELECT d.idDiscipline, d.idUser, d.name, d.color, d.project, d.classroom, d.weight,
              ds.idDisciplineSchedule, ds.day, ds.startTime, ds.endTime
       FROM discipline d
       LEFT JOIN discipline_schedule ds ON d.idDiscipline = ds.idDiscipline
       WHERE d.idUser = ?
       ORDER BY d.idDiscipline, ds.idDisciplineSchedule`,
      [idUser]
    )

    const map = new Map()
    for (const row of rows) {
      if (!map.has(row.idDiscipline)) {
        map.set(row.idDiscipline, new DisciplineModel(
          row.idDiscipline, row.idUser, row.name, row.color,
          row.project, row.classroom, row.weight, []
        ))
      }
      if (row.idDisciplineSchedule) {
        map.get(row.idDiscipline).schedules.push({
          idDisciplineSchedule: row.idDisciplineSchedule,
          day: row.day,
          startTime: row.startTime,
          endTime: row.endTime,
        })
      }
    }

    return Array.from(map.values())
  }

  async _insertSchedules(conn, idDiscipline, schedules = []) {
    if (!schedules.length) return
    const values = schedules.map(s => [idDiscipline, s.day, s.startTime, s.endTime])
    await conn.query(
      "INSERT INTO discipline_schedule (idDiscipline, day, startTime, endTime) VALUES ?",
      [values]
    )
  }
}

export default DisciplineRepository
