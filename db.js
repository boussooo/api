const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // ton user MySQL
  password: "",      // ton mot de passe
  database: "yobbal_ride"
});

db.connect(err => {
  if (err) {
    console.error("Erreur de connexion MySQL:", err);
  } else {
    console.log("Connecté à MySQL");
  }
});

module.exports = db;
