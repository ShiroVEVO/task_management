import { TaskContext } from "@/context/TaskContext"
import { use } from "react"

const LogPage = () => {
    const { tasks, categories } = use(TaskContext)
    return (
        <div>

        </div>
    )
}

export default LogPage
