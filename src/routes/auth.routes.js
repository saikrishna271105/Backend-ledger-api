const express = require('express')

const router = express.Router()

const AuthController = require('../controllers/auth.controller')

router.post('/register',AuthController.RegisterUser)

router.post('/login',AuthController.LoginUser)

module.exports = router