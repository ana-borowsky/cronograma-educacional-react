import { db } from "../db.js"
import ScheduleModel from "../Models/ScheduleModel.js"

// Planned sessions — tasks that have a planning + schedule record
const PLANNED_SELECT = `
  SELECT
    user.idUser,
    planning.idPlanning,
    task.idTask,
    planning.startTime      AS startHour,
    planning.endTime        AS endHour,
    planning.executionDate,
    task.name               AS text,
    task.type               AS taskType,
    task.dueDate            AS taskDueDate,
    task.weight             AS taskWeight,
    discipline.color,
    discipline.name         AS disciplineName
  FROM beezer.schedule
  JOIN beezer.planning   AS planning   ON beezer.schedule.idPlanning  = planning.idPlanning
  JOIN beezer.task       AS task       ON planning.idTask              = task.idTask
  JOIN beezer.discipline AS discipline ON task.idDiscipline            = discipline.idDiscipline
  JOIN beezer.user       AS user       ON beezer.schedule.idUser       = user.idUser
`

// Unplanned tasks — shown by dueDate at a fixed 09:00–10:00 slot when no planning exists for that week
const UNPLANNED_SELECT = `
  SELECT
    discipline.idUser,
    NULL                   AS idPlanning,
    task.idTask,
    '09:00:00'             AS startHour,
    '10:00:00'             AS endHour,
    task.dueDate           AS executionDate,
    task.name              AS text,
    task.type              AS taskType,
    task.dueDate           AS taskDueDate,
    task.weight            AS taskWeight,
    discipline.color,
    discipline.name        AS disciplineName
  FROM beezer.task       AS task
  JOIN beezer.discipline AS discipline ON task.idDiscipline = discipline.idDiscipline
`

const rowToModel = (row) => {
  const execDate = row.executionDate instanceof Date
    ? row.executionDate
    : new Date(row.executionDate + 'T12:00:00')

  const jsDayOfWeek = execDate.getDay()
  const dayIndex = jsDayOfWeek === 0 ? 6 : jsDayOfWeek - 1

  const parseHour = (t) => {
    if (typeof t === 'string') return Number(t.split(':')[0])
    // mysql2 may return TIME as a string like '09:00:00'
    return Number(String(t).split(':')[0])
  }

  return new ScheduleModel({
    idUser:         row.idUser,
    idPlanning:     row.idPlanning,
    idTask:         row.idTask,
    dayIndex,
    startHour:      parseHour(row.startHour),
    endHour:        parseHour(row.endHour),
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
      PLANNED_SELECT +
      `WHERE user.idUser = ? AND task.status = 'Pendente' ORDER BY planning.executionDate`,
      [idUser]
    )
    return rows.map(rowToModel).map(s => { delete s.idUser; return s })
  }

  async getWeekScheduleByUser(idUser, startDate) {
    const first = new Date(`${startDate}T12:00:00`)
    const last  = new Date(first)
    last.setDate(last.getDate() + 6)
    const start = first.toISOString().split('T')[0]
    const end   = last.toISOString().split('T')[0]

    // 1. Fetch planned sessions for this week
    const [plannedRows] = await db.query(
      PLANNED_SELECT +
      `WHERE user.idUser = ? AND task.status = 'Pendente'
       AND planning.executionDate BETWEEN ? AND ?`,
      [idUser, start, end]
    )

    // 2. If no planned sessions, fall back to tasks by dueDate
    if (plannedRows.length === 0) {
      const [unplannedRows] = await db.query(
        UNPLANNED_SELECT +
        `WHERE discipline.idUser = ? AND task.status = 'Pendente'
         AND task.dueDate BETWEEN ? AND ?
         ORDER BY task.dueDate`,
        [idUser, start, end]
      )
      return unplannedRows.map(rowToModel).map(s => { delete s.idUser; return s })
    }

    return plannedRows.map(rowToModel).map(s => { delete s.idUser; return s })
  }
}

export default ScheduleRepository
