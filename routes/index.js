const dataProvider = require('../data/dataProvider');
const express = require('express');
const router = express.Router();

// middleware de proteccion
function protegerRuta(req, res, next) {
  if (req.session.usuario) {
    next();
  } else {
    res.redirect('/login');
  }
}

// inicio
router.get('/', function(req, res) {
  res.render('inicio'); 
});

// login
router.get('/login', function(req, res) {
  res.render('login');
});

// login real con json
router.post('/login', function(req, res) {

  const email = req.body.email;
  const password = req.body.password;

  const usuario = dataProvider.getUsuarioPorEmailYPassword(email, password);

  if (usuario) {
    req.session.usuario = usuario;
    res.redirect('/catalogo');
  } else {
    res.render('login', { error: 'Datos incorrectos' });
  }

});

// contacto
router.get('/contacto', function(req, res) {
  res.render('contacto');
});

// catalogo protegido
router.get('/catalogo', protegerRuta, function(req, res) {

  const peliculas = dataProvider.getPeliculas();

  res.render('catalogo', {
    peliculas: peliculas,
    usuario: req.session.usuario
  });

});

router.get('/pelicula/:id', protegerRuta, function(req, res) {

  const id = req.params.id;
  const pelicula = dataProvider.getPeliculaPorId(id);

  if (!pelicula) {
    return res.redirect('/catalogo');
  }

  res.render('pelicula', {
    pelicula: pelicula,
    usuario: req.session.usuario
  });

});

// logout
router.get('/logout', function(req, res) {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;