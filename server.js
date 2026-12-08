require('dotenv').config();
const express = require('express');
const cors = require('cors');

const produtoRoutes = require('./public/routes/produtoRoutes.js');
const usuarioRoutes = require('./public/routes/usuarioRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

app.use('/api/produtos', produtoRoutes);
app.use('/api/usuarios', usuarioRoutes);

app.get('/api', (req, res) => {
    res.json({ mensagem: 'API de produtos funcionando!' });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});