const express = require("express");
const path = require("path");
const PORT = process.env.PORT;
const posts = require("./Router/routes");
const { sequelize } = require("./Models/model");

const app = express();

// Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Routes
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/posts", posts);

async function start() {
	try {
		await sequelize.authenticate();
		await sequelize.sync();
		console.log("Database connected & synced");
		app.listen(PORT, () => console.log(`Listening to port ${PORT}`));
	} catch (error) {
		console.log("Error Connecting to the SqLite");
	}
}
start();
