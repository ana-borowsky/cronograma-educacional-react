import Layout from "../components/layout/Layout"
import ToDoList from "../containers/schedule/ToDoList"
import Schedule from "../containers/schedule/Schedule"

const ScheduleAndTasks = () => {
  return (
    <Layout>
      <div className="flex gap-6 w-full mt-6 justify-center pt-2 pl-8 pr-12 pb-8">
        <Schedule />
        <ToDoList />
      </div>
    </Layout>
  )
}

export default ScheduleAndTasks
