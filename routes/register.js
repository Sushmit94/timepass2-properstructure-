const express = require('express');
const router = express.Router();

const { registerUser, getHomePage, getdashboard } = require('../controllers/controller');

router.get('/', getHomePage);
router.post('/', registerUser);
router.get('/dashboard',getdashboard);


module.exports = router;
