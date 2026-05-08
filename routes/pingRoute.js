const express = require("express");
const express = express.Router();
const { getPing } = require("../controllers/pingControllers");
Router.get("/ping", getPing);
module.exports = router;