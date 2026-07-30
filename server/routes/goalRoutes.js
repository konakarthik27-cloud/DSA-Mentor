const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
    createGoal,
    getGoal
} = require("../controllers/goalController");

router.post(
    "/",
    verifyToken,
    createGoal
);

router.get(
    "/",
    verifyToken,
    getGoal
);

module.exports = router;