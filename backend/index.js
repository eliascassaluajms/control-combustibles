const express = require('express');
const app = express();
const port = process.env.PORT_BACKEND || 5000;

app.get('/', (req, res) => {
  res.send('Servidor Backend de Gestión de Combustibles Corriendo Correctamente');
});

app.listen(port, () => {
  console.log(`Backend escuchando en el puerto ${port}`);
});
