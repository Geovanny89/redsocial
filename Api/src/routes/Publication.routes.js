const express = require('express');
const {createPublication, getPublications } = require('../controller/Publication.controller');
const { validateCreatePublication } = require('../Validators/Auth');

const router = express.Router();

router.post('/publication', validateCreatePublication, createPublication);
router.get('/publications', getPublications);

module.exports = router;
