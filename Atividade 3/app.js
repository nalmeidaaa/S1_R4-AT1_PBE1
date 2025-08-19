const express = require('express');
const app = express();
const PORT = 8081;

app.get("/operacao/:tipo", (req, res) => {
    try {
        const tipo = req.params.tipo;
        const numUm = parseFloat(req.query.numUm);
        const numDois = parseFloat(req.query.numDois);

        if (numUm == undefined || isNaN(numUm) || numDois == undefined || isNaN(numDois)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }

        let total = 0

        switch (tipo) {
            case "soma":
                total = numUm + numDois
                break;
            case "subtracao":
                total = numUm - numDois
                break;
            case "divisao":
                if (numDois == 0) {
                    return res.status(400).send(`<h1>Erro 400</h1> <h1>Não é possível dividir por 0</h1>`)
                } else
                    total = numUm / numDois
                break;
            case "multiplicacao":
                total = numUm * numDois
                break;
            default:
                return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }
        return res.status(200).send(`<h1>O resultado desse cáculo é ${total}</h1>`)
    }



    catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});