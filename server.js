const express = require("express");
const crudRoutes = require("./crud");

const app = express();
app.use(express.json()); 

// Utilisation des routes CRUD
app.use("/", crudRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

