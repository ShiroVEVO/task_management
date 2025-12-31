import MainLayout from "@/Layouts/MainLayout";
import LogPage from "@/Pages/LogPage";
import { lazy } from "react";
import { createBrowserRouter } from "react-router";

//const statisticsLoader = lazy(() => import('/'));
//const calendarLoader = lazy(() => import('/'));

export const TaskManagerAppRouter = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <h1>Dashboard</h1>
            },
            {
                path: 'log',
                element: <LogPage />
            },
            {
                path: 'calendar',
                element: <h1>calendar</h1>
            },
            {
                path: 'statistics',
                element: <h1>statistics</h1>
            },
        ]
    },
    {
        path: '*',
        element: <h1>error</h1>
    },
]);