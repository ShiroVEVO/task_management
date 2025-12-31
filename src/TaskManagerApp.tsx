import { Router, RouterProvider } from 'react-router'
import './App.css'
import { TaskManagerAppRouter } from './Router/TaskManagerAppRouter'
import TaskContextProvider from './context/TaskContext'

const TaskManagerApp = () => {
  return (
    <TaskContextProvider>
      <RouterProvider router={TaskManagerAppRouter} />
    </TaskContextProvider>
  )
}

export default TaskManagerApp
