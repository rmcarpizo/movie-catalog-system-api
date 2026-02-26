

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
require('dotenv').config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_STRING);

mongoose.connection.once("open", () => console.log("Now connected to MongoDB Atlas."));

// Routes Middleware
const movieRoutes = require("./routes/movie");
const userRoutes = require("./routes/user");

app.use("/movies", movieRoutes);
app.use("/users", userRoutes);


app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).send({ error: "Something went wrong!" });
});


if (require.main === module) {
	app.listen(process.env.PORT || 4000, () => {
		console.log(`API is now online on port ${process.env.PORT || 4000}`);
	});
}

module.exports = { app, mongoose };