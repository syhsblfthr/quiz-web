import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLoaderData } from 'react-router'
import DMLModal from './DMLModal'
import DeleteModal from './DeleteModal'

function View() {
	const id = (() => {
		const data = useLoaderData()
		return data.id
	})()

	const [data, setData] = useState('')
	const [openUpdateModal, setOpenUpdateModal] = useState(false)
	const [openDeleteModal, setOpenDeleteModal] = useState(false)
	const [portal, setPortal] = useState(null)

	console.log(data.deadline)

	useEffect(() => {
		(async () => {
			const r = await fetch(`http://localhost:4000/api/todos/${id}`)

			if (r.status == 404)
			{
				alert('Data tidak ditemukan')
				window.location.replace('/')
			}

			const j = await r.json()

			setData(j)
		})()
	}, [])

	const flexcol = {
		display: 'flex',
		flexDirection: 'column'
	}

	const flex = {
		display: 'flex',
		width: 'fit-content'
	}

	return (
		<>
			<div style={{
				height: '100vh',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center'
			}}>
				<div style={{
					display: 'flex',
					columnGap: '32px'
				}}>
					<div style={{ display: 'flex', flexDirection: 'column' }}>
						<div style={ flexcol }>
							<span style={{ fontSize: '2rem' }}>Judul</span>
							<span>{ data.title }</span>
						</div>
						<div style={ flexcol }>
							<span style={{ fontSize: '2rem' }}>Deskripsi</span>
							<span>{ data.description }</span>
						</div>
					</div>
					<div style={{ display: 'flex', flexDirection: 'column' }}>
						<div style={{ display: 'flex', flexDirection: 'column' }}>
							<div style={flexcol}>
								<span style={{ fontSize: '2rem' }}>Status</span>
								<span>{ data.status }</span>
							</div>
							<div style={flexcol}>
								<span style={{ fontSize: '2rem' }}>Prioritas</span>
								<span>{ data.priority }</span>
							</div>
							<div style={flexcol}>
								<span style={{ fontSize: '2rem' }}>Deadline</span>
								<span>{ (new Date(data.deadline)).toLocaleDateString() }</span>
							</div>
						</div>
						<div style={ flex }>
							<button onClick={ () => setOpenUpdateModal(true) } type="button">Perbarui</button>
							<button onClick={ () => setOpenDeleteModal(true) } type="button">Hapus</button>
						</div>
					</div>
				</div>
			</div>
			{
				openUpdateModal &&
				createPortal(
					<DMLModal
						setState={ setOpenUpdateModal }
						title={ data.title }
						description={ data.description }
						priority={ data.priority }
						status={ data.status }
						deadline={ data.deadline.substring(0, 10) }
						type="update"
						id={ id }
					/>, document.body)
			}
			{
				openDeleteModal &&
				createPortal(
					<DeleteModal
						id={ id }
						setState={ setOpenDeleteModal }
					/>
				, document.body)
			}
		</>
	)
}

export default View
