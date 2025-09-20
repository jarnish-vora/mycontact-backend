const express = require('express');
const { registerUser } = require('../controllers/userController');
const { loginUser } = require('../controllers/userController');
const { currentUser } = require('../controllers/userController');
const validateTokenHandler = require('../middleware/validateTokenHandler');

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', loginUser);

router.get('/current', validateTokenHandler,currentUser);

module.exports = router;