const { check } = require("express-validator");
const { validateResult } = require("../utils/handlevalidator");

const validateLogin = (req, res, next) => {
  const auth = req.headers.authorization;

  if (!auth || !auth.startsWith('Basic ')) {
    return res.status(401).json({ message: 'Credenciales requeridas' });
  }

  // Decodificar Basic Auth
  const base64 = auth.split(' ')[1];
  let decoded;

  try {
    decoded = Buffer.from(base64, 'base64').toString('utf8');
  } catch (err) {
    return res.status(400).json({ message: 'Credenciales inválidas' });
  }

  const [email, password] = decoded.split(':');

  if (!email || !password) {
    return res.status(400).json({ message: 'Email y password requeridos' });
  }

  req.auth = { email, password };

  next();
};

const validateRegister = [
  check("name")
    .notEmpty().withMessage("El nombre es obligatorio")
    .bail()
    .isLength({ min: 3, max: 99 }).withMessage("El nombre debe tener mínimo 3 caracteres"),

  check("lastName")
    .notEmpty().withMessage("El apellido es obligatorio")
    .bail()
    .isLength({ min: 3, max: 99 }).withMessage("El apellido debe tener mínimo 3 caracteres"),

  check("email")
    .notEmpty().withMessage("El email es obligatorio")
    .bail()
    .isEmail().withMessage("Email inválido"),

  check("password")
    .notEmpty().withMessage("La contraseña es obligatoria")
    .bail()
    .isLength({ min: 8, max: 15 }).withMessage("La contraseña debe tener entre 8 y 15 caracteres"),

  (req, res, next) => validateResult(req, res, next)
];
const validateCreatePublication = [
  check('message')
    .notEmpty().withMessage('El mensaje es obligatorio'),

  check('userId')
    .notEmpty().withMessage('El usuario es obligatorio')
    .isInt().withMessage('userId debe ser un número'),

  (req, res, next) => validateResult(req, res, next)
];

module.exports = { validateLogin, validateRegister,validateCreatePublication };