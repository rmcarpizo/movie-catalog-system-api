const Movie = require("../models/Movie");

// Admin: Create a movie
module.exports.addMovie = (req, res) => {
	let newMovie = new Movie({
		title: req.body.title,
		director: req.body.director,
		year: req.body.year,
		description: req.body.description,
		genre: req.body.genre
	});

	return newMovie.save()
		.then((savedMovie) => res.status(201).send(savedMovie))
		.catch((err) => {
			console.error("Error in saving movie: ", err);
			return res.status(500).send({ error: "Failed to save the movie" });
		});
};

// All Users: Get all movies
module.exports.getAllMovies = (req, res) => {
	return Movie.find({})
		.then((movies) => {
			return res.status(200).send({ movies });
		})
		.catch((err) => {
			console.error("Error in fetching movies: ", err);
			return res.status(500).send({ error: "Error fetching movies." });
		});
};

// All Users: Get a single movie by id
module.exports.getMovieById = (req, res) => {
	return Movie.findById(req.params.id)
		.then((movie) => {
			if (!movie) {
				return res.status(404).send({ error: "Movie not found" });
			}
			return res.status(200).send({ movie });
		})
		.catch((err) => {
			console.error("Error in fetching movie: ", err);
			return res.status(500).send({ error: "Error fetching movie." });
		});
};

// Admin: Update a movie
module.exports.updateMovie = (req, res) => {
	let movieUpdates = {
		title: req.body.title,
		director: req.body.director,
		year: req.body.year,
		description: req.body.description,
		genre: req.body.genre
	};

	return Movie.findByIdAndUpdate(req.params.id, movieUpdates, { new: true })
		.then((updatedMovie) => {
			if (!updatedMovie) {
				return res.status(404).send({ error: "Movie not found" });
			}
			return res.status(200).send({
				message: "Movie updated successfully",
				updatedMovie: updatedMovie
			});
		})
		.catch((err) => {
			console.error("Error in updating movie: ", err);
			return res.status(500).send({ error: "Error in updating movie." });
		});
};

// Admin: Delete a movie
module.exports.deleteMovie = (req, res) => {
	return Movie.findByIdAndDelete(req.params.id)
		.then((deletedMovie) => {
			if (!deletedMovie) {
				return res.status(404).send({ error: "Movie not found" });
			}
			return res.status(200).send({ message: "Movie deleted successfully" });
		})
		.catch((err) => {
			console.error("Error in deleting movie: ", err);
			return res.status(500).send({ error: "Error in deleting movie." });
		});
};

// Authenticated Users: Add a comment to a movie
module.exports.addComment = (req, res) => {
	const newComment = {
		userId: req.user.id,
		comment: req.body.comment
	};

	return Movie.findByIdAndUpdate(
		req.params.id,
		{ $push: { comments: newComment } },
		{ new: true }
	)
		.then((updatedMovie) => {
			if (!updatedMovie) {
				return res.status(404).send({ error: "Movie not found" });
			}
			return res.status(200).send({
				message: "Comment added successfully",
				updatedMovie: updatedMovie
			});
		})
		.catch((err) => {
			console.error("Error in adding comment: ", err);
			return res.status(500).send({ error: "Error in adding comment." });
		});
};

// Authenticated Users: Get all comments of a movie
module.exports.getComments = (req, res) => {
	return Movie.findById(req.params.id)
		.then((movie) => {
			if (!movie) {
				return res.status(404).send({ error: "Movie not found" });
			}
			return res.status(200).send({ comments: movie.comments });
		})
		.catch((err) => {
			console.error("Error in fetching comments: ", err);
			return res.status(500).send({ error: "Error fetching comments." });
		});
};