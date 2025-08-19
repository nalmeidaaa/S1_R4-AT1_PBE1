const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {
    try {
        const operacao = req.query.operacao;
        const numUm = parseFloat(req.query.numUm);
        const numDois = parseFloat(req.query.numDois);

        if (numUm == undefined || isNaN(numUm) || numDois == undefined || isNaN(numDois)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }

        if (operacao == "soma") {
            let total = (numUm + numDois)
            res.status(200).send(`<h1>O resultado da adição é: ${total} </h1>`);
        }

        if (operacao == "subtracao") {
            let total = (numUm - numDois)
            res.status(200).send(`<h1>O resultado da subtração é: ${total} </h1>`);
        }

        if (operacao == "divisao") {
            if (numDois == 0) {
                return res.status(400).send(`<h1>Erro 400</h1> <h1>Não é possível dividir por 0</h1>`)
            } else {
                let total = (numUm / numDois)
                res.status(200).send(`<h1>O resultado da divisao é: ${total} </h1>`);
            }
        }

        if (operacao == "multiplicacao") {
            let total = (numUm * numDois)
            res.status(200).send(`<h1>O resultado da multiplicacao é: ${total} </h1>`);
        }

    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});