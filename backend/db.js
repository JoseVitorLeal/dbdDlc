const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "benserverplex.ddns.net",
  user: "alunos",
  password: "senhaAlunos",
  database: "web_03tb",
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error("Erro ao conectar:", err);
  } else {
    console.log("Conectado ao MySQL!");
  }
});

module.exports = connection;