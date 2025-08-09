const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    console.error(' Error de conexión a MongoDB:', error);
    process.exit(1); // Detiene la app si hay error
  }
};

module.exports = connectDB;
