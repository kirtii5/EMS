const express = require("express");
const DepartmentController = require("../controllers/department.controller");
const auth = require("../middlewares/auth.middleware");
const { requireAdmin } = require("../middlewares/role.middleware");

const router = express.Router();

router.post("/", auth, requireAdmin, DepartmentController.create);
router.get("/", auth, requireAdmin, DepartmentController.list);

module.exports = router;
