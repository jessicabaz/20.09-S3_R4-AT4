const express = require("express");
const app = express();
const PORT = 3000;

const fs = require("fs"); 

app.get("/eventos", (req, res)=>{

    try{
        const data = fs.readFileSync("./eventos.json", "utf-8");
        let eventos = JSON.parse(data);

        const {dataEventos} = req.query;
        if(dataEventos) {
            eventos = eventos.filter(eventos=>
                eventos.data.toLowerCase() 
                .includes(dataEventos.toLowerCase()));
        }

        res.status(200).json(eventos);

    } catch(error){
        console.error("Error ao ler arquivo JSON: ", error);
        res.status(500).json({message: "Erro interno no servidor"});
    }
    
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})