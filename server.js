import { filmes, clientes } from "./banco-fake.js"
import express from "express"

const app = express();

app.use(express.json());

app.get('/filmes', (request, response) => {
    return response.json(filmes);
});

app.get('/clientes', (request, response) => {
    return response.json(clientes);
});

app.get('/filmes/:genero_filme', (request, response) => {

    const genero_filme = request.params.genero_filme;

    const filme_filtrado = filmes.find(f => f.genero.toLowerCase() === genero_filme.toLowerCase());

    if (!filme_filtrado) {
        return response.status(404).json({ mensagem: "Filmes não encontrados" });
    }

    return response.json(filme_filtrado);
});

app.get('/clientes/:id', (request, response) => {

    const id_clinte = request.params.id;

    const cliente_filtrado = clientes.find(c => c.id == id_clinte);

    if (!cliente_filtrado) {
        return response.status(404).json({ mensagem: "Cliente não encontrado." });
    }

    return response.json(cliente_filtrado);

});

app.post('/clientes', (request, response) => {

    const { nome, email, faixa_etaria } = request.body;

    const Email_existente = clientes.some(cliente => cliente.email == request.body.email);

    if (!Email_existente) {
        const cliente = {
            id: clientes.length + 1,
            nome,
            email,
            faixa_etaria
        }

        clientes.push(cliente)



        return response.json(clientes);

    }

    return response.status(404).json({ mensagem: "Email já cadastrado" });


});




app.listen(3333, () => console.log("Servidor rodando na porta 3333"));