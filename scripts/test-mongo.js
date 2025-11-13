import mongoose from 'mongoose';

const uri = process.env.MONGO_ATLAS_URI;

if (!uri) {
  console.error('No se encontró MONGO_ATLAS_URI en el entorno.');
  process.exit(1);
}

(async () => {
  try {
    console.log('Intentando conectar a Mongo con URI:', uri);
    await mongoose.connect(uri, { dbName: 'dds-grupo3-db' });
    console.log('Conexión a Mongo OK');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error al conectar a Mongo:', err.message || err);
    if (err && err.errmsg) console.error('err.errmsg =', err.errmsg);
    process.exit(2);
  }
})();
