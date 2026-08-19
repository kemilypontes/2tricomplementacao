const express = require("express");
const app = express();

const db = require("./database/bd.js");

app.set("view engine", "ejs");
app.set("views", "./site");

app.use(express.static("./"));

app.get("/portifolio", (req, res) => {
    res.render("portifolio", {
        dados: db
    });
});

app.listen(3000, () => {
    console.log("Servidor iniciado!");
});