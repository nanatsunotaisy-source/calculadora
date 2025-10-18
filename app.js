const express = require('express');
const app = express();
const PORT = 8081;

app.get('/', (req, res)=>{

    res.send('Sevidor Express Funcionando!');

});


// 1. Rota de soma

app.get('/soma/:numUm/: numDois', (req, res)=>{

    const numUm = parseFloat (req.params.numUm);

    const numDois = parseFloat (req.params.numDois);



    if (isNaN(numUm) || isNaN(numDois)) {

        return res.status(400) .send('Erro: um dos parâmetros não é um número válido. ');

    }
    const resultado = numUm + numDois;
    
    res.send(`Resultado da soma: ${resultado}`);

});



// 2. Rota de Subtração

app.get('/subtracao/: numUm/: numDois', (req, res)=>{

    const numUm = parseFloat(req.params.numUm);

    const numDois = parseFloat(req.params.numDois);

    if (isNaN(numUm) || isNaN(numDois)) {


        return res.status(400) .send('Erro: Um dos parâmetros não é um número válido. ');


    }



    const resultado = numUm - numDois;

    res.send(`Resultado da subtração: ${resultado}`);

});



// 3. Rota de Multiplicação

app.get('/multiplicacao/ :numUm/: numDois', (req,res)=>{

    const numUm = parseFloat(req.params.numUm);

    const numDois = parseFloat(req.params.numDois);



    if (isNaN(numUm) || isNaN(numDois)) {

        return res.status(400).send('Erro: Um dos parâemtros não é um número válido.');

    }



    const resultado = numUm * numDois;

    res,send(`Resultado da multiplicação: ${resultado}`);


});



// 4. Rota de Divição

app.get('/divisao/:numUm/: numDois', (req, res)=>{

    const numUm = parseFloat(req,params.numUm);

    const numDois = parseFloat(req.params.numDois);



    if (is|NaN(numUm) || isNaN(numDois)) {

        return res.status(400).send('Erro: Um dos parâmetros não é um número válido.');

    }



    if (numDois === 0) {

        return res.status(400).send('|Erro: Um dos parâmetros não é permitido. ');

    }

    const resultado = numUm / numDois;

res.send(`Resultado da Divisão: ${resultado}`);

});




app.listen(PORT, ()=>{
    console.log(`Servidor rodando em htto://localhost:${PORT}`)
});
