
const express = require('express')

const accountModel = require('../models/account.model')

const authMiddleware = require('../middlewares/auth.middleware')

const accountController = require('../controllers/account.controller')

const router = express.Router()

router.post("/",authMiddleware.authMiddleware,accountController.createAccount)

router.get("/getAllAccounts",authMiddleware.authMiddleware,accountController.getAllAccounts)

router.get("/getBalance/:id",authMiddleware.authMiddleware,accountController.getBalance)

module.exports=router