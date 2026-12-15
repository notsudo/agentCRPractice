const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// TODO: set up whatever Express needs so it can read a JSON request body.
app.use(express.json());

// TODO: decide where notes are stored (in memory) and how ids are assigned.
const notes = []
let nextId = 1;

/**
 * GET /notes
 * Respond with a JSON array of all notes ([] on a fresh start).
 */
app.get("/notes", (req, res) => {
  res.json(notes)
});

/**
 * POST /notes
 * Body: {"text": "..."}
 * Valid text: add a note, respond 201 with the new note (it must include an id).
 * Missing or empty text: respond 400.
 */
app.post("/notes", (req, res) => {
  const text = req.body?.text

  if (!text) {
    return res.status(400).json({error: "Missing or empty text"})
  }

  const note = {id: nextId, text: text}
  notes.push(note)
  nextId++
  res.status(201).json(note)
});

/**
 * GET /notes/:id
 * Respond with that note, or 404 if no note has that id.
 */
app.get("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id)

  if (!note) {
    return res.status(404).json({error: "No matching id"})
  }
  return res.json(note)
});

app.put('/notes/:id', (req,res) => {
  const id = Number(req.params.id);
  const note = notes.findIndex((n) => n.id === id)
  const text = req.body?.text

  if (!text || typeof text !== "string") {
    return res.status(400).json({error: "Missing or empty text"})
  }

  if (note === -1) {
    return res.status(404).json({error: "No matching id"})
  }

  notes[note].text = text
  return res.status(200).json(notes[note])
})

app.delete("/notes/:id", (req,res) => {
  const id = Number(req.params.id);
  const note = notes.findIndex((n) => n.id === id )

  if (note === -1 ) {
    return res.status(404).json({error: "No matching id"})
  }

  notes.splice(note,1)
  return res.status(204).end()

})

app.listen(PORT, () => {
  console.log(`Notes API listening on port ${PORT}`);
});
