const express = require('express');
const cors = require('cors');
const pg = require('pg');

const app = express();

app.use(express.json());
app.use(cors());

const pg_pool = new pg.Pool({
	user: 'postgres',
	password: 'superpassword',
	host: 'localhost',
	port: 5432,
	database: 'qw'
});

app.get('/api/todos', async (req, res) => {
	const result = await pg_pool.query('SELECT * FROM todos');
	res.send(result.rows);
});

app.get('/api/todos/:id', async (req, res) => {
	const result = await pg_pool.query(`SELECT * FROM todos WHERE id = ${req.params.id}`);
	if (result.rowCount == 0)
		res.sendStatus(404)
	else
		res.send(result.rows[0])
})

app.post('/api/todos', async (req, res) => {
	await pg_pool.query(`
		INSERT INTO todos (title, description, priority, status, deadline) VALUES (
			\'${req.body.title}\',
			\'${req.body.description}\',
			\'${req.body.priority}\',
			\'${req.body.status}\',
			\'${req.body.deadline}\'
		)
	`)
	res.sendStatus(200)
})


app.put('/api/todos/:id', async (req, res) => {
	await pg_pool.query(`
		UPDATE todos
		SET title = \'${req.body.title}\',
			description = \'${req.body.description}\',
			priority = \'${req.body.priority}\',
			status = \'${req.body.status}\',
			deadline = \'${req.body.deadline}\'
		WHERE
			id = ${req.params.id}
	`);

	res.sendStatus(200)
});

app.delete('/api/todos/:id', async (req, res) => {
	await pg_pool.query(`
		DELETE FROM todos WHERE id=${req.params.id}
	`)

	res.sendStatus(200)
});

app.listen(4000, () => {
	console.log('App is running...');
});
