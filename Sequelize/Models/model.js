const { Sequelize, DataTypes } = require("sequelize");
const path = require("path");

const sequelize = new Sequelize({
	dialect: "sqlite",
	storage: path.join(__dirname, "./data.sqlite"),
	logging: console.log,
});

const Post = sequelize.define("Post", {
	title: { type: DataTypes.STRING, allowNull: false },
	done: { type: DataTypes.BOOLEAN, defaultValue: false },
});

module.exports = { sequelize, Post };
