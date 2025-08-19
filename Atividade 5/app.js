const express = require('express');
const app = express();
const PORT = 8081;

app.get("/saudacao/:nome", (req, res) => {
    try {
        const nome = (req.params.nome);
        const hora = parseInt(req.query.hora);

        if (nome == undefined || !isNaN(nome) || hora == undefined || isNaN(hora)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }
        if (hora < 0 || hora > 24) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Hora inválida!</h1>`)
        }

        if (hora < 12) {
            return res.status(200).send(`<h1>Bom dia, ${nome}!`)
        } else if (hora < 19) {
            return res.status(200).send(`<h1>Bom tarde, ${nome}!`)
        } else if (hora <= 24) {
            return res.status(200).send(`<h1>Bom noite, ${nome}!`)
        }

    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});