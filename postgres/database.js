const { Client } = require("pg");
const express = require("express");
const app = express();

app.use(express.json());

const client = new Client({
	host: "localhost",
	user: "postgres",
	database: "test",
	port: 5432,
	password: "kirito",
});

client.connect().then(() => console.log("Connected Successfully"));

app.get("/fetchdata", (req, res) => {
	const fetch_query = "SELECT * FROM demotable";
	client.query(fetch_query, (err, result) => {
		if (err) {
			res.send(err);
		} else {
			console.log(result);
			res.send(result.rows);
		}
	});
});

app.post("/postData", (req, res) => {
	const { id, name } = req.body;
	const insert_query = "INSERT INTO demotable (id, name) VALUES ($1, $2)";
	client.query(insert_query, [id, name], (err, result) => {
		if (err) {
			res.send(err);
		} else {
			console.log(result);
			res.send("POSTED DATA");
		}
	});
});

app.put("/update/:id", (req, res) => {
	const id = parseInt(req.params.id);
	const name = req.body.name;
	const update_query = "UPDATE demotable SET name=$1 where id=$2";
	client.query(update_query, [name, id], (err, result) => {
		if (err) {
			res.send(err);
		} else {
			console.log(result);
			console.log("Update Success!");
			res.send("Updated");
		}
	});
});

app.delete("/delete/:id", (req, res) => {
	const id = parseInt(req.params.id);
	const delete_query = "DELETE FROM demotable WHERE id=$1";
	client.query(delete_query, [id], (err, result) => {
		if (err) {
			res.send(err);
		} else {
			console.log(result);
			res.send("Deleted");
		}
	});
});

app.listen(3000, () => console.log("Server is running..."));
