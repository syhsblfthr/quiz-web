import './DMLModal.css'

function DeleteModal({ id, setState }) {
	const closeModal = () => {
		setState(false)
	}

	const del = async () => {
		await fetch(
			`http://localhost:4000/api/todos/${id}`,
			{ method: 'DELETE' }
		)

		window.location.reload()
	}

	return (
		<div className="modal-root" onClick={ closeModal }>
			<div className="modal-box" onClick={ e => evt.stopPropagation() }>
				<span>Apakah kamu yakin?</span>
				<div className="modal-double-field">
					<button onClick={ closeModal } type="button">Cancel</button>
					<button onClick={ del } type="button">Ya</button>
				</div>
			</div>
		</div>
	)
}

export default DeleteModal
