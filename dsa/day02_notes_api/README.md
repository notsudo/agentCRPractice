# Day 02: notes REST API (Node + Express)

## Diagnostic (answer from memory BEFORE any code)
In your own words: what is the difference between GET and POST, and what do status codes 200, 201, 400, and 404 each mean? No looking it up. Wrong answers are fine, just write them down first.

Your answer (write it here, then correct it after the build):
The Get request is basically waiting for data to be sent from the server to the user that calls it . The post request is sending data to the server. 200 and 201 mean succeeded and 400 and 404 means that it did'nt work.

Corrected:
1.Get: The client only asks for data and normally sends no body. The server replies using res, and nothing on the server changes(res.body server reply)
2.Post The client sends a JSON body like {"text": "hi"}. The server reads it from req.body, creates a note with an id and adds it to the notes array.
3.Status Codes
200 Ok: the request succeeded, such as getting the notes.
201 Created: It succeeded and made something new, such as a new note
400 Bad request: the client sent invalid input, such as missing or empty text.
404 Not found: what was asked for doesn't exist such as notes/999

req vs res: req is what comes in from the client, and res is what the server sends pack

## Problem
Build a tiny in-memory REST API for a "notes" resource in `server.js`, from scratch:
1. `GET /notes` returns a JSON array of notes.
2. `POST /notes` with JSON body `{"text": "..."}` adds a note and returns 201 with the new note, which has an id.
3. `GET /notes/:id` returns that note, or 404 if it does not exist.
4. `POST /notes` with a missing or empty text returns 400.

No database, auth, or extra routes.

## Done when
- [ ] `curl localhost:3000/notes` returns `[]` on a fresh start.
- [ ] A curl POST with text returns status 201 and a note containing an id.
- [ ] `curl localhost:3000/notes/999` returns status 404.
- [ ] A curl POST with an empty body returns status 400.
- [ ] With the server freshly started, `node test_server.js` prints "all tests passed".
- [ ] Pushed to a GitHub repo with a README listing those 4 curl commands and your diagnostic answers (corrected after).

Note: the tests expect a fresh server (empty notes). Restart the server before each test run.

## Run it
```
npm install
node server.js
```

Then, in a second terminal:
```
# list notes: [] on a fresh start
curl -i localhost:3000/notes

# add a note: 201
curl -i -X POST localhost:3000/notes -H "Content-Type: application/json" -d '{"text":"hi"}'

# unknown id: 404
curl -i localhost:3000/notes/999

# empty body: 400
curl -i -X POST localhost:3000/notes
```

## Time box
2 hours hard stop. Suggested: 15 min diagnostic and setup, 60 min build, 25 min test with curl, 20 min README and push. If time runs out with 3 of 4 routes working, push what works and note the gap.

Note: today.md describes a JavaScript build, so this folder uses `server.js` (the solution stubs) and `test_server.js` (the checks) in place of `solution.py` and `test_solution.py`.
