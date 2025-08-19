const express = require('express');
const app = express();
const PORT = 8081;

app.get("/adicao/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.query.numUm);
        const numDois = parseFloat(req.query.numDois);
        
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }

        let total = (numUm+numDois)

        res.status(200).send(`<h1>O resultado da adição é: ${total} </h1>`);
        
    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

// Subtração
app.get("/subtracao/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.params.numUm);
        const numDois = parseFloat(req.params.numDois);
        
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }

        let total = (numUm-numDois)

        res.status(200).send(`<h1>O resultado da subtração é: ${total} </h1>`);
        
    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

// Divisão
app.get("/divisao/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.params.numUm);
        const numDois = parseFloat(req.params.numDois);
        
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }

        if(numDois == 0){
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Não é possível dividir por 0</h1>`)
        }

        let total = (numUm/numDois)

        res.status(200).send(`<h1>O resultado da divisão é: ${total} </h1>`);
        
    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

// Multiplicação
app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.params.numUm);
        const numDois = parseFloat(req.params.numDois);
        
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }

        let total = (numUm*numDois)

        res.status(200).send(`<h1>O resultado da multiplicação é: ${total} </h1>`);
        
    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }

});



app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});