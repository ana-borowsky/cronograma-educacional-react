import { db } from "../db.js"
import ScheduleModel from "../Models/ScheduleModel.js"

const BASE_SELECT = `
  SELECT
    user.idUser,
    planning.idPlanning,
    task.idTask,
    planning.startTime   AS startHour,
    planning.endTime     AS endHour,
    planning.executionDate,
    task.name            AS text,
    task.type            AS taskType,
    task.dueDate         AS taskDueDate,
    task.weight          AS taskWeight,
    discipline.color,
    discipline.name      AS disciplineName
  FROM beezer.schedule
  JOIN beezer.planning   AS planning   ON beezer.schedule.idPlanning  = planning.idPlanning
  JOIN beezer.task       AS task       ON planning.idTask              = task.idTask
  JOIN beezer.discipline AS discipline ON task.idDiscipline            = discipline.idDiscipline
  JOIN beezer.user       AS user       ON beezer.schedule.idUser       = user.idUser
`

const rowToModel = (row) => {
  const execDate = row.executionDate
  const jsDayOfWeek = execDate.getDay()
  const dayIndex = jsDayOfWeek === 0 ? 6 : jsDayOfWeek - 1
  const startHour = Number(row.startHour.split(":")[0])
  const endHour   = Number(row.endHour.split(":")[0])

  return new ScheduleModel({
    idUser:         row.idUser,
    idPlanning:     row.idPlanning,
    idTask:         row.idTask,
    dayIndex,
    startHour,
    endHour,
    text:           row.text,
    color:          row.color,
    executionDate:  execDate,
    disciplineName: row.disciplineName,
    taskType:       row.taskType,
    taskDueDate:    row.taskDueDate,
    taskWeight:     row.taskWeight,
  })
}

class ScheduleRepository {
  constructor() {}

  async insertSchedule(idUser) {
    const [result] = await db.query(
      `INSERT INTO schedule (idUser, idPlanning)
       SELECT DISTINCT d.idUser, p.idPlanning
       FROM planning p
       INNER JOIN task t       ON p.idTask       = t.idTask
       INNER JOIN discipline d ON t.idDiscipline = d.idDiscipline
       WHERE d.idUser = ?`,
      [idUser]
    )
    return result
  }

  async getScheduleByUser(idUser) {
    const [rows] = await db.query(
      BASE_SELECT + `WHERE user.idUser = ? AND task.status = 'Pendente' ORDER BY planning.executionDate`,
      [idUser]
    )
    return rows.map(rowToModel).map(s => { delete s.idUser; return s })
  }

  async getWeekScheduleByUser(idUser, startDate) {
    const first = new Date(`${startDate}T12:00:00`)
    const last  = new Date(first)
    last.setDate(last.getDate() + 6)

    const [rows] = await db.query(
      BASE_SELECT +
      `WHERE user.idUser = ? AND task.status = 'Pendente'
       AND planning.executionDate BETWEEN ? AND ?
       ORDER BY planning.executionDate`,
      [idUser, first.toISOString().split('T')[0], last.toISOString().split('T')[0]]
    )
    return rows.map(rowToModel).map(s => { delete s.idUser; return s })
  }
}

export default ScheduleRepository
