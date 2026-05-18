import { useState } from 'react'
import Layout from "../components/layout/Layout"
import ToDoList from "../containers/schedule/ToDoList"
import Schedule from "../containers/schedule/Schedule"

const getStartOfWeek = (date) => {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(d.setDate(diff))
}

const ScheduleAndTasks = () => {
  const [weekStartDate, setWeekStartDate] = useState(
    getStartOfWeek(new Date())
  )

  return (
    <Layout>
      <div className="flex gap-6 w-full mt-6 justify-center pt-2 pl-8 pr-12 pb-8">
        <Schedule weekStartDate={weekStartDate} onWeekChange={setWeekStartDate} />
        <ToDoList weekStartDate={weekStartDate} />
      </div>
    </Layout>
  )
}

export default ScheduleAndTasks
