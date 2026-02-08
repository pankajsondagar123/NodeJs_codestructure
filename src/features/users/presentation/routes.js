const express = require('express');
const UserController = require('./UserController');

const router = express.Router();

router.post('/', UserController.createUser);
router.get('/', UserController.getUsers);

module.exports = router;
