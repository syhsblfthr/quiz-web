import { createContext, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink } from 'react-router'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import DMLModal from './DMLModal'
import DeleteModal from './DeleteModal'
import './App.css'

const StateContext = createContext({ 'todos': null, 'setTodos': null })
export { StateContext }

function TodoItem({id, judul, setActiveTodo, setOpenDeleteModal, status, priority, deadline}) {
	const del = () => {
		setActiveTodo(id)
		setOpenDeleteModal(true)
	}

	return (
		<tr>
			<td>{ judul }</td>
			<td>{ status }</td>
			<td>{ priority }</td>
			<td>{ (new Date(deadline)).toLocaleDateString() }</td>
			<td>
				<NavLink style={({isActive, isPending}) => ({'textDecoration': 'none', color: 'inherit' })} to={ `/${id}` }>
					<button style={{ cursor: 'pointer' }} type="button">
						View
					</button>
				</NavLink>
				<button onClick={ del } type="button">Delete</button>
			</td>
		</tr>
	)
}

function App() {
	const [todos, setTodos] = useState([])
	const [openModal, setOpenModal] = useState(false)
	const [activeTodo, setActiveTodo] = useState(-1)
	const [openDeleteModal, setOpenDeleteModal] = useState(false)

	useEffect(() => {
		(async () => {
			const response = await fetch('http://localhost:4000/api/todos')
			const json = await response.json();

			setTodos(json)
		})()
	}, []);

	const addTodo = () => {
		setOpenModal(true)
	}

	return (
		<div class="app-root">
			<h1>Todo List</h1>
			<button type="button" onClick={ addTodo }>Tambah Todo</button>

			<table style={{ marginTop: '12px' }}>
				<thead>
					<tr>
						<th>Judul</th>
						<th>Status</th>
						<th>Prioritas</th>
						<th>Deadline</th>
						<th>Aksi</th>
					</tr>
				</thead>
				<tbody>
					{ todos.map(todo =>
						<TodoItem
							key={todo.id}
							id={todo.id}
							setActiveTodo={setActiveTodo}
							setOpenDeleteModal={setOpenDeleteModal}
							judul={todo.title}
							status={todo.status}
							priority={todo.priority}
							deadline={todo.deadline}
						/>)
					}
				</tbody>
			</table>
			{
				openModal && createPortal(
					<DMLModal
						setState={ setOpenModal }
						type="add"
					/>,
					document.body
				)
			}
			{
				openDeleteModal && createPortal(
					<DeleteModal
						id={ activeTodo }
						setState={ setOpenDeleteModal }
					/>,
					document.body
				)
			}
		</div>
	)
}

export default App
