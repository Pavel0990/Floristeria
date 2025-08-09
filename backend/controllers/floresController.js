const Flower = require('../models/flower');

exports.crearFlor = async (req, res) => {
  try {
    const flor = new Flower(req.body);
    const nuevaFlor = await flor.save();
    res.status(201).json(nuevaFlor);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear flor', error });
  }
};

exports.obtenerFlores = async (req, res) => {
  try {
    const flores = await Flower.find();
    res.json(flores);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener flores', error });
  }
};

exports.actualizarFlor = async (req, res) => {
  try {
    const flor = await Flower.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(flor);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar flor', error });
  }
};

exports.eliminarFlor = async (req, res) => {
  try {
    await Flower.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Flor eliminada' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar flor', error });
  }
};
