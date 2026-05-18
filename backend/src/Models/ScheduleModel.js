class ScheduleModel {
  constructor({
    idUser,
    dayIndex,
    startHour,
    endHour,
    text,
    color,
    executionDate,
    disciplineName,
    taskType,
    taskDueDate,
    taskWeight,
    idPlanning,
    idTask,
  }) {
    this.idUser = idUser
    this.dayIndex = dayIndex
    this.startHour = startHour
    this.endHour = endHour
    this.text = text
    this.color = color
    this.executionDate = executionDate
    this.disciplineName = disciplineName
    this.taskType = taskType
    this.taskDueDate = taskDueDate
    this.taskWeight = taskWeight
    this.idPlanning = idPlanning
    this.idTask = idTask
  }
}

export default ScheduleModel
