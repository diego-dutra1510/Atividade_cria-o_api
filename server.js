import { filmes, clientes } from "./banco-fake.js"
import express from "express"
import cors from "cors"

const app = express();

app.use(express.json());
app.use(cors())

app.get('/filmes', (request, response) => {
    return response.json(filmes);
});

app.get('/clientes', (request, response) => {
    return response.json(clientes);
});

app.get('/filmes/:id', (request, response) => {

    const id_filme = request.params.id;

    const filme_filtrado = filmes.find(f => f.id == id_filme);

    if (!filme_filtrado) {
        return response.status(404).json({ mensagem: "Filmes não encontrados" });
    }

    return response.json(filme_filtrado);
});

app.put('/filmes/:id', (request, response) => {

    const id_filme = request.params.id;
    const filme_filtrado = filmes.find(f => f.id == id_filme);

    if (!filme_filtrado) {
        return response.status(404).json({ mensagem: "Filme não encontrado." });
    }

    const { nome, genero, nota } = request.body;

    filme_filtrado.nome = nome;
    filme_filtrado.genero = genero;
    filme_filtrado.nota = nota;

    return response.json(filme_filtrado);
});

app.post('/filmes', (request, response) => {

    const { nome, genero, img, nota } = request.body;
    const filme = {
        id: filmes.length + 1,
        nome,
        genero,
        img,
        nota
    }
    filmes.push(filme);
    return response.json(filmes);

});

app.delete('/filmes/:id', (request, response) => {
    const id_filme = Number(request.params.id);

    const index = filmes.findIndex(f => f.id === id_filme);

    if (index === -1) {
        
    }

    filmes.splice(index, 1);

    return response.json(filmes);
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