import express from 'express';
const app = express();
const port = 3000;

app.use(express.json());

let teaData = [];
let nextId = 1;

// POST /tea - Add a new tea
app.post('/tea', (req, res) => {
  const { name, type, origin } = req.body;

  if (!name || !type || !origin) {
    return res.status(400).json({ error: 'All fields (name, type, origin) are required.' });
  }

  const newTea = { id: nextId++, name, type, origin };
  teaData.push(newTea);
  res.status(201).json(newTea);
});

// ✅ GET /tea - Retrieve all teas
app.get('/tea', (req, res) => {
  res.json(teaData);
});
// ✅ GET /tea/:id - Retrieve a tea by ID

app.get('/tea/:id', (req, res) => {
  const teaId = parseInt(req.params.id, 10);
  const tea = teaData.find(t => t.id === teaId);
    if (!tea) { 

    return res.status(404).json({ error: 'Tea not found.' });
    }
    res.json(tea);

});

//put /tea/:id - Update a tea by ID
app.put('/tea/:id', (req, res) => {
    const teaId = parseInt(req.params.id, 10);
    const { name, type, origin } = req.body;
    const teaIndex = teaData.findIndex(t => t.id === teaId);
    if (teaIndex === -1) {
        return res.status(404).json({ error: 'Tea not found.' });
    }
    if (!name || !type || !origin) {
        return res.status(400).json({ error: 'All fields (name, type, origin) are required.' });
    }

    teaData[teaIndex] = { id: teaId, name, type, origin };
    res.json(teaData[teaIndex]);
});



// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});