class DisciplineModel {
  constructor(
    idDiscipline,
    idUser,
    name,
    color,
    project,
    classroom,
    weight,
    schedules = []   // [{ day, startTime, endTime }]
  ) {
    this.idDiscipline = idDiscipline
    this.idUser = idUser
    this.name = name
    this.color = color
    this.project = project
    this.classroom = classroom
    this.weight = weight
    this.schedules = schedules
  }
}

export default DisciplineModel
