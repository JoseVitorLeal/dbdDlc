const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());



app.get("/produtos", (req, res) => {
  db.query("SELECT * FROM dlcs_dbd", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


app.post("/produtos", (req, res) => {
  const { nome, killer, sobrevivente, descricao } = req.body;

  const sql = `
    INSERT INTO dlcs_dbd (nome, killer, sobrevivente, descricao)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [nome, killer, sobrevivente, descricao], (err) => {
    if (err) return res.status(500).send(err);
    res.send("DLC cadastrada!");
  });
});


app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});