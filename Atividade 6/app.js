const express = require('express');
const app = express();
const PORT = 8081;

app.get("/imc", (req, res) => {
    try {
        const peso = parseFloat(req.query.peso);
        const altura = parseFloat(req.query.altura);

        if (peso == undefined || isNaN(peso) || altura == undefined || isNaN(altura)) {
            return res.status(400).send(`<h1>Erro 400</h1> <h1>Campos obrigatórios não preenchidos!</h1>`)
        }
        let imc = peso / (altura * altura)
        if (imc < 18.5) {
            return res.status(200).send(`<h1>O seu IMC é de ${imc}</h1> <h1>Classificação: Abaixo do peso.</h1>`)
        } else if (imc < 25) {
            return res.status(200).send(`<h1>O seu IMC é de ${imc}</h1> <h1>Classificação: Peso normal.</h1>`)
        } else if (imc < 30) {
            return res.status(200).send(`<h1>O seu IMC é de ${imc}</h1> <h1>Classificação: Sobrepeso.</h1>`)
        } else if (imc < 35) {
            return res.status(200).send(`<h1>O seu IMC é de ${imc}</h1> <h1>Classificação: Obesidade grau I.</h1>`)
        } else if (imc < 40) {
            return res.status(200).send(`<h1>O seu IMC é de ${imc}</h1> <h1>Classificação: Obesidade grau II.</h1>`)
        }else if (imc >= 40) {
            return res.status(200).send(`<h1>O seu IMC é de ${imc}</h1> <h1>Classificação: Obesidade grau III.</h1>`)
        }
    } catch (error) {

        console.error("Erro capturado:", error);
        res.status(500).send("Erro interno no servidor!");
    }
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});