const express = require("express"); 

const app = express();

app.use(express.json());

app.get("",(req,res)=>{
    res.send("API de Filmes")
})

const PORT = 3000; 

app.listen( PORT, ()=>{
  console.log(`Servidor rodando na porta http:localhost:${PORT}`)
} )

const filmes = [
    {
        id: 1,
        titulo: "Interestelar",
        genero: "Ficção"
    },

    {
        id: 2,
        titulo: "velozes e furiosos 5",
        genero: "ação"
    },

    {
        id: 3,
        titulo: "As branquelas",
        genero: "Comédia"
    },
    {
        id: 4,
        titulo: "O Poderoso Chefão",
        genero: "Drama"
    },

    {
        id: 5,
        titulo: "missão impossível",
        genero: "Ação"
    },
    
    {
        id: 6,
        titulo: "Até que a sorte nos separe",
        genero: "Comédia"
    },

    {
        id: 7,
        titulo: "Oblivion",
        genero: "Ficção"
    },
]



app.get("/filmes", (req, res)=> {
res.json(filmes);    
});



app.get("/filmes/:id", (req, res) => {

    const id = Number(req.params.id)

    const filmeEncontrado = filmes.find( filmes=> filmes.id === id )

    res.json(filmeEncontrado)

   
})

 app.post("/filmes", (req, res) => {

    const novoFilme = {
    
id: filmes.length + 1,

titulo: req.body.titulo,
genero: req.body.genero

    };

    filmes.push(novoFilme);
    res.send(novoFilme);

    res.send(`O Filme ${novoFilme.titulo} cadastrado com sucesso`)

        
    });




   const series = [
  {
    id: 1,
    titulo: "Stranger Things",
    genero: "Ficção Científica",
  },
  {
    id: 2,
    titulo: "Friends",
    genero: "Comédia",
  },
  {
    id: 3,
    titulo: "O Mentalista",
    genero: "Drama",
  },

    ];




    app.get("/series", (req, res) =>{
        res.send(series);
    });


    app.post("/series", (req, res)=>{

        const novaSerie ={
            id: series.lenght + 1,
            titulo: req.body.titulo,
            genero: req.body.genero
        }

        series.push(novaSerie);
        res.send(`A série ${novaSerie.titulo} foi cadastrada com sucesso`)
        
    })






