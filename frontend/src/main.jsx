import { createRoot } from 'react-dom/client'
import {
	createBrowserRouter,
	useLoaderData,
	RouterProvider
} from "react-router"
import View from './ViewTodo'
import App from './App'
import './index.css'

const router = createBrowserRouter([
	{
		path: "/",
		Component: App
	},
	{
		path: ":id",
		loader: async ({ params }) => {
			return { 'id': params.id }
		},
		Component: View
	},
])

createRoot(document.getElementById('root')).render(
	<RouterProvider router={router} />
)
