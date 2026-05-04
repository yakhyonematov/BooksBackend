const express = require("express")
const router = express.Router()
const controllerUser = require("../controllers/controllerUser")

router.post(
    "/register",
    controllerUser.registerUser
)

router.post(
    "/login",
    controllerUser.loginUser
)

module.exports = router