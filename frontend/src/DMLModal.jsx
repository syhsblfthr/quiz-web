import { useEffect, useState } from 'react'
import './DMLModal.css'

function Field({children, title, type, state, setState}) {
	const controller = e => {
		setState(e.target.value)
	}

	return (
		<div className="modal-field">
			<span>{title}</span>
			{
				(type == "textarea") && <textarea value={ state } onChange={ controller }></textarea>
				|| (type == "dropdown") && (
					<select value={ state } onChange={ controller }>
						{children}
					</select>
				)
				|| (<input value={ state } onChange={ controller } type={type} />)
			}
		</div>
	)
}

function DMLModal({ setState, id, type, title = '', description = '', priority = 'high', status = 'TO-DO', deadline = '' }) {
	const [_id, setId] = useState(id)
	const [_title, setTitle] = useState(title)
	const [_description, setDescription] = useState(description)
	const [_priority, setPriority] = useState(priority)
	const [_status, setStatus] = useState(status)
	const [_deadline, setDeadline] = useState(deadline)

	const closeModal = () => {
		setState(false)
	}

	const add = async () => {
		await fetch(
			`http://localhost:4000/api/todos`,
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					'title': _title,
					'description': _description,
					'priority': _priority.toLowerCase(),
					'status': _status,
					'deadline': _deadline
				})
			}
		)

		window.location.reload()
	}

	const update = async () => {
		await fetch (
			`http://localhost:4000/api/todos/${id}`,
			{
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					'id': id,
					'title': _title,
					'description': _description,
					'priority': _priority.toLowerCase(),
					'status': _status,
					'deadline': _deadline
				})
			}
		)

		window.location.reload()
	}

	return (
		<div onClick={ closeModal } className="modal-root">
			<div onClick={ evt => evt.stopPropagation() } className="modal-box">
				<span>{ type == 'add' ? 'Tambahkan' : 'Perbarui' } Data</span>
				<div>
					<Field state={ _title } setState={ setTitle } title="Judul" type="text" />
					<Field state={ _description } setState={ setDescription } title="Deskripsi" type="textarea" />
					<div className="modal-double-field">
						<Field state={ _status } setState={ setStatus } title="Status" type="dropdown">
							<option>TO-DO</option>
							<option>Done</option>
						</Field>
						<Field state={ _priority } setState={ setPriority } title="Prioritas" type="dropdown">
							<option>High</option>
							<option>Medium</option>
							<option>Low</option>
						</Field>
					</div>
					<Field state={ _deadline } setState={ setDeadline } title="Deadline" type="date" />
					<div>
						<button onClick={ closeModal } type="button">Cancel</button>	
						<button onClick={ type == "add" ? add : update } type="button">Add/Update</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default DMLModal
