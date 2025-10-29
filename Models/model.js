const { Sequelize, DataTypes } = require("sequelize");
const path = require("path");
const sequelize = new Sequelize({
	dialect: "sqlite",
	storage: path.join(__dirname, "../data.sqlite"),
	logging: false,
});

const Post = sequelize.define(
	"Post",
	{
		title: {
			type: DataTypes.STRING,
			allowNull: false,
		},
	},
	{
		tableName: "posts",
	}
);

module.exports = { sequelize, Post };
