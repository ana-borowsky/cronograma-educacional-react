import DisciplineModel from "../Models/DisciplineModel.js"
import DisciplineService from "../Services/DisciplineService.js"

const ALLOWED_COLORS = ["yellow", "red", "green", "blue", "purple", "orange", "pink", "white", "black"]

function isColorAllowed(color) {
  return ALLOWED_COLORS.includes(color)
}

function parseSchedules(body) {
  // Accept either a `schedules` array or the legacy single day/startTime/endTime
  if (Array.isArray(body.schedules) && body.schedules.length > 0) {
    return body.schedules
  }
  if (body.day && body.startTime && body.endTime) {
    return [{ day: body.day, startTime: body.startTime, endTime: body.endTime }]
  }
  return []
}

class DisciplineController {

  static async insertDiscipline(req, res) {
    try {
      const { idUser, name, color, project, classroom, weight } = req.body

      if (!isColorAllowed(color)) return res.status(422).json({ error: "Cor inválida!" })

      const schedules = parseSchedules(req.body)

      const result = await new DisciplineService().insert(
        new DisciplineModel(null, idUser, name, color, project, classroom, weight, schedules)
      )

      res.status(200).json({ id: result.insertId, name })
    } catch (err) {
      console.error(err)
      res.status(500).json({ error: "Erro ao inserir a disciplina" })
    }
  }

  static async delete(req, res) {
    try {
      const { idDiscipline } = req.params
      const deleteResult = await new DisciplineService().delete(Number(idDiscipline))
      if (deleteResult.affectedRows === 0) {
        return res.status(404).json({ error: "Disciplina não encontrada" })
      }
      return res.status(200).json({ message: "Disciplina excluída com sucesso" })
    } catch (err) {
      console.error(err)
      res.status(400).json({ error: "Erro ao deletar a disciplina." })
    }
  }

  static async updateDiscipline(req, res) {
    try {
      const { idUser, idDiscipline, name, color, project, classroom, weight } = req.body

      if (!isColorAllowed(color)) return res.status(422).json({ error: "Cor inválida!" })

      const schedules = parseSchedules(req.body)

      const updateResult = await new DisciplineService().update(
        new DisciplineModel(idDiscipline, idUser, name, color, project, classroom, weight, schedules)
      )

      if (!updateResult || updateResult.affectedRows === 0) {
        return res.status(404).json({ error: "Disciplina não encontrada!" })
      }

      res.status(200).json({ idDiscipline, idUser, name, color, project, classroom, weight, schedules })
    } catch (err) {
      console.error(err)
      res.status(500).json({ error: "Erro ao atualizar a disciplina" })
    }
  }

  static async getAll(req, res) {
    try {
      const { idUser } = req.params
      const result = await new DisciplineService().getAll(Number(idUser))
      if (!result) return res.status(404).json({ error: "Usuário não encontrado!" })
      return res.status(200).json(result)
    } catch (err) {
      console.error(err)
      res.status(500).json({ error: "Erro ao obter disciplinas" })
    }
  }
}

export default DisciplineController
