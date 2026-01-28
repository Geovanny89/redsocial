const express = require('express');
const authRoutes = require('./Auth.routes');
const publication= require('./Publication.routes');

const router = express.Router();

router.use(authRoutes);
router.use(publication);

module.exports = router;
