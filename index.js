require('dotenv').config();
const mysql = require('mysql2');

// Crear conexión a partir de DATABASE_URL
const connection = mysql.createConnection(process.env.DATABASE_URL);

connection.connect(err => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
    return;
  }
  console.log('Conectado a la base de datos MySQL.');

  // Ejemplo de consulta
  connection.query('SELECT * FROM productos LIMIT 5', (error, results) => {
    if (error) {
      console.error('Error en la consulta:', error);
    } else {
      console.log('Resultados:', results);
    }
    connection.end();
  });
});
