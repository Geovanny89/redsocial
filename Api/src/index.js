const express = require('express');
require('dotenv').config();
const cors = require('cors');
const bodyParser = require('body-parser');
const sequelize = require('./db/database')
const seedDatabase = require('./seeders/seed');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


const PORT = process.env.PORT || 3001;
app.use('/api/', require('./routes/index'))
async function main() {
    try {
        await sequelize.authenticate();
        console.log('Connection se ha establecido correctamente.');
        require('./models/index.js')

        console.log("//======================== Conectado ======================//",Object.keys(sequelize.models));

        await sequelize.sync({ alter: true });
      
        await seedDatabase();
        // await sequelize.sync({ force: true }); 

        console.log('Todos los modelos sincronizados successfully.');
      } catch (error) {
        console.error('la conexion a fallado:', error);
      }
  }

app.listen(PORT,() => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})

main();