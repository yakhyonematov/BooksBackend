const express = require("express");
const router = express.Router();
const controllerOTP = require('../controllers/controllerOTP')

router.post("/sent", controllerOTP.sendOTP);

router.post("/verify", controllerOTP.verifyOTP)


module.exports = router;
