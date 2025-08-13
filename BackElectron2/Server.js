const express = require('express');
const cors = require('cors');
const obterModelo = require('./functions/Modelo');
require('./functions/Conexao');
const mongoose = require('mongoose');


const app = express();
app.use(cors());
app.use(express.json());

app.post("/mensagem/:codigo", async (req, res) => {
    console.log("Requisição recebida");
    const { mensagem } = req.body
    const codigo  = req.params.codigo;
    let nome = req.body.nome || "Anônimo";
    const Modelo = obterModelo(codigo);
    await Modelo.create({ nome: nome, mensagem });
    res.send({ sucesso: true });
})

app.get("/mensagem/:codigo", async (req, res) => {
    const Modelo = obterModelo(req.params.codigo);
    const mensagens = await Modelo.find().sort({ tempo: 1 });
    res.send(mensagens);
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
})