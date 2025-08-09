const express = require('express');
const router = express.Router();
const floresController = require('../controllers/floresController');

router.post('/', floresController.crearFlor);
router.get('/', floresController.obtenerFlores);
router.put('/:id', floresController.actualizarFlor);
router.delete('/:id', floresController.eliminarFlor);

module.exports = router;
