const express = require('express');

const { validateRegister, validateLogin } = require('../Validators/Auth');
const { registerCtrl } = require('../controller/Auth.controller');
const { loginCtrl } = require('../controller/Auth.controller');

const router = express.Router();

router.post('/register', validateRegister, registerCtrl);
router.get('/login', validateLogin, loginCtrl);


module.exports = router;
