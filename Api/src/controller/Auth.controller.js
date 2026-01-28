const { matchedData } = require('express-validator');
const { encrypt,compare} = require('../utils/handlePassword');
const User  = require('../models/User/User');
const { tokenSign } = require('../utils/handleJwt');

const registerCtrl = async (req, res) => {
    try {
        const requestData = matchedData(req);
        //  console.log("soy la data", requestData)
        const existingUser = await User.findOne({
            where: { email: requestData.email }
            });

        if (existingUser) {
            
            return res.status(400).json({ error: 'El correo electrónico ya está registrado' });
        }

        
        const password = await encrypt(requestData.password);
        const body = { ...requestData, password };
        const newUser = await User.create(body);

        res.send(newUser);
    } catch (error) {
        console.log(error)
        res.status(500).send({ message: error.message })
    }
}
const loginCtrl = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: 'Se requieren credenciales para iniciar sesión'
      });
    }

    if (!authHeader.startsWith('Basic ')) {
      return res.status(401).json({
        message: 'Formato de autenticación inválido'
      });
    }

    const encodedCredentials = authHeader.split(' ')[1];
    const decodedCredentials = Buffer
      .from(encodedCredentials, 'base64')
      .toString('utf-8');

    const [email, password] = decodedCredentials.split(':');

    if (!email || !password) {
      return res.status(400).json({
        message: 'Credenciales incompletas'
      });
    }

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        message: 'Usuario no encontrado'
      });
    }

    const passwordIsValid = await compare(password, user.password);

    if (!passwordIsValid) {
      return res.status(401).json({
        message: 'Usuario o contraseña incorrectos'
      });
    }

    user.set('password', undefined, { strict: false });

    const token = await tokenSign(user);

    res.json({
      token,
      user
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
    registerCtrl,
    loginCtrl
}