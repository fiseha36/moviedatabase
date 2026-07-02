const express = require("express");
const router = express.Router();

const authRoutes = require("./Routes/authRoutes");
const preferenceRoutes = require("./Routes/preferenceRoutes");
const aiRoutes = require("./Routes/aiRoutes");

router.use("/auth", authRoutes);
router.use("/preferences", preferenceRoutes);
router.use("/", aiRoutes); // exposes /api/recommendations

module.exports = router;
