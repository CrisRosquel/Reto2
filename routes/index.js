const express = require('express');
const router = express.Router();

/* GET /: Renderiza la página inicial (Inicio). */
router.get('/', function(req, res, next) {
  res.render('inicio'); 
});

/* GET /login: Renderiza la página de login. */
router.get('/login', function(req, res, next) {
  res.render('login');
});

/* POST /login: procesa el formulario de envío y redirige al inicio */
router.post('/login', function(req, res, next) {
  // Aquí se simula el proceso de inicio de sesión.
  // Cumpliendo tu requisito: lleva al usuario a la página de inicio (/)
  res.redirect('/'); 
});

/* GET /contacto: Renderiza la página de contacto. */
router.get('/contacto', function(req, res, next) {
  res.render('contacto');
});

module.exports = router;