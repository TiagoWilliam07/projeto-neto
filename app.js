const express = require("express")
const app = express()
const port = 3000

// criação da nota raiz

app.get('/', (reg, res) => {
    console.log("Rota Raiz encontrada!")
    res.send("<br><h1>Saudações! </h1>" + 
            "<br><h2> Rota Raiz encontrada</h2>" +
            "<br><h2> Bem vindo ao servidor Express</h2>")
})


// Criação rota Sobre

app.get('/sobre', (reg, res) => {
    console.log("Rota sobre encontrada!")
    res.send("<br><h1>Sobre</h1>" + 
            "<br><h2> OldBike </h2>" +
            "<br><h2> OldBike é um site especializado em motos antigas </h2>")
})

// Criação rota contato

app.get('/contato', (reg, res) => {
    console.log("Rota contato encontrada!")
    res.send("<br><h1>Contato</h1>" + 
            "<br><h2>  WhatsApp: 16 99999.9999 </h2>" +
            "<br><h2 Instagram: @OldBike.Antigas</h2>" +
            "<br><h2 Facebook: OldBike.Antigas </h2>")
})

// Criação rota Missao

app.get('/missao', (reg, res) => {
    console.log("Rota Missão encontrada!")
    res.send("<br><h1>Missão</h1>" + 
            "<br><h2> Nossa missão e manter vivo todas as lembranças e historias ja vividas em cima de uma moto...</h2>")
})

// Criação rota visão

app.get('/visao', (req, res) => {
    console.log("Rota 'visao' encontrada!");
    res.send(
        "<h1>Visão</h1>" +
        "<h2>Ser a principal referência em curadoria e restauração de motos antigas no Brasil, unindo colecionadores e preservando o patrimônio histórico motorizado...</h2>"
    );
});

// Criação rota valores

app.get('/valores', (reg, res) => {
    console.log("Rota Valores encontrada!")
    res.send("<br><h1>Valores </h1>" + 
            "<br><h2 - Autenticidade: Compromisso com a originalidade e a preservação histórica. </h2>" + 
            "<br><h2 - Paixão: O amor pelo motociclismo clássico como motor de nossas ações. </h2>" + 
            "<br><h2 - Excelência: Rigor técnico e atenção minuciosa aos detalhes. </h2>" + 
            "<br><h2 - Integridade: Transparência absoluta em cada restauração e venda.</h2>" + 
            "<br><h2 - Legado: Preservar o passado para inspirar o futuro das estradas.. </h2>")
})

// Criação rota equipe

app.get('/equipe', (reg, res) => {
    console.log("Rota equipe encontrada!")
    res.send("<br><h1>Equipe</h1>" + 
            "<br><h2> Somos 10 Colaboradores apaixonados por moto, confira nossas redes sociais e fique sempre atualizados. </h2>" +
            "<br><h2 Instagram: @OldBike.Antigas</h2>" +
            "<br><h2 Facebook: OldBike.Antigas </h2>")
})

app.use((req, res) => {
  res.status(404).sendFile(__dirname + '/erro404.html');
});


//instanciar o servidor web

try{
    app.listen(port, ()=> {
        console.log(`\n Servidor Rodando em http://localhost:${port}`)
    })
    
}
catch (error){

    console.log("Ocorreu um ERRO ao inicializar o servidor Web")
}