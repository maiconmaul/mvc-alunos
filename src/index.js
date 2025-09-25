const express = require('express');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use('/students', studentRoutes);

app.get('/', (_, res) => res.json({ ok: true, service: 'alunos-api' }));

app.listen(PORT, () => console.log(`✔️ http://localhost:${PORT}`));
