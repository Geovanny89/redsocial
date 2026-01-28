const User = require('../models/User/User');
const Publication = require('../models/Publication/Publication');
const { encrypt } = require('../utils/handlePassword');

const seedDatabase = async () => {
  try {
    const usersData = [
      { name: 'Juan', lastName: 'Pérez', email: 'juan@test.com', message: 'Hola, esta es mi primera publicación,desde que inicie en esta red social!' },
      { name: 'María', lastName: 'Gómez', email: 'maria@test.com', message: 'Hoy ha sido un dos genial para compartir con ustedes' },
      { name: 'Carlos', lastName: 'Ramírez', email: 'carlos@test.com', message: 'Saludos a todos desde colombia!' },
      { name: 'Mayde', lastName: 'Becerra', email: 'mayde@mayde.com', message: 'Saludos hoy esta hacieendo un dia soleado' },
      { name: 'Jose', lastName: 'Casadiegos', email: 'Jose@jose.com', message: 'quiero ir a la playa este fin de semana' },
      { name: 'Michelle', lastName: 'Pérez', email: 'michellep@michelle.com', message: 'Hola, como estan incrible este dia!' },
      { name: 'Esperanza', lastName: 'Rodriguez', email: 'esperanza@esperanza.com', message: 'Los espero esta tarde en el parque para compartir un rato agradable' },
      { name: 'Alfonso', lastName: 'Bernal', email: 'alfonso@alfonso.com', message: 'Saludos hoy es un dia perfecto para aprender algo nuevo' },
      { name: 'Sofia', lastName: 'Calderon', email: 'sofia@sofia.com', message: 'Hoy quiero compartir que soy abuela por primera vez!' },
      { name: 'Gustavo', lastName: 'Becerra', email: 'gustavo@gustavo.com', message: 'Esta tremendo este nuevo proyecto de red social' }
    ];

    console.log('🚀 Iniciando carga de datos...');

  
    const defaultPassword = await encrypt('12345678');

   
    const tasks = usersData.map(async (item) => {
      const { message, ...profile } = item;

   
      const [user, created] = await User.findOrCreate({
        where: { email: profile.email },
        defaults: { ...profile, password: defaultPassword }
      });

      if (created) {
        console.log(`✅ Nuevo usuario: ${user.name}`);
      }

      
      const alreadyHasPost = await Publication.findOne({ where: { userId: user.id, message } });
      
      if (!alreadyHasPost) {
        await Publication.create({
          message: message,
          userId: user.id
        });
      }
    });

    await Promise.all(tasks);
    console.log(' Seed finalizado: usuarios procesados correctamente.');

  } catch (error) {
    console.error('❌ Error en el Seed:', error.message);
  }
};

module.exports = seedDatabase;