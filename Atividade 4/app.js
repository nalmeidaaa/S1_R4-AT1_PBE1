const express = require('express');
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
    try {
        const ano = parseFloat(req.params.ano);

        if (ano == undefined || isNaN(ano)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }

        if (ano % 4 == 0) {
            return res.status(200).send(`<h1>O ano ${ano} é bissexto</h1>`)
        } else {
            return res.status(200).send(`<h1>O ano ${ano} não é bissexto</h1>`)
        }

    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});