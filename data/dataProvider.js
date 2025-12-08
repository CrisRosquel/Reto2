// dataProvider.js
// leer datos de json

const fs = require('fs');
const path = require('path');

function leerJSON(nombreFichero) {
  const ruta = path.join(__dirname, nombreFichero);
  const contenido = fs.readFileSync(ruta, 'utf-8');
  return JSON.parse(contenido);
}

// peliculas

function getPeliculas() {
  return leerJSON('peliculas.json');
}

function getPeliculaPorId(idBuscado) {
  const peliculas = getPeliculas();
  const idNum = Number(idBuscado);
  return peliculas.find(p => p.id === idNum);
}

// usuarios

function getUsuarios() {
  return leerJSON('usuarios.json');
}

function getUsuarioPorEmailYPassword(email, password) {
  const usuarios = getUsuarios();
  return usuarios.find(
    u => u.email === email && u.password === password
  );
}

module.exports = {
  getPeliculas,
  getPeliculaPorId,
  getUsuarios,
  getUsuarioPorEmailYPassword
};