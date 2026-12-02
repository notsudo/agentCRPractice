const express = require("express");

const app = express();
const PORT = 3000;

// TODO: set up whatever Express needs so it can read a JSON request body.

// TODO: decide where notes are stored (in memory) and how ids are assigned.

/**
 * GET /notes
 * Respond with a JSON array of all notes ([] on a fresh start).
 */
app.get("/notes", (req, res) => {
  // TODO
});

/**
 * POST /notes
 * Body: {"text": "..."}
 * Valid text: add a note, respond 201 with the new note (it must include an id).
 * Missing or empty text: respond 400.
 */
app.post("/notes", (req, res) => {
  // TODO
});

/**
 * GET /notes/:id
 * Respond with that note, or 404 if no note has that id.
 */
app.get("/notes/:id", (req, res) => {
  // TODO
});

app.listen(PORT, () => {
  console.log(`Notes API listening on port ${PORT}`);
});
