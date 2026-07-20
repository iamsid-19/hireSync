const express = require("express");
const {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication,
    updateStatus,
} = require("../controllers/applicationController");

const router = express.Router();

router.get("/", getAllApplications);
router.post("/", createApplication);
router.patch("/:id/status", updateStatus);
router.get("/:id", getApplicationById);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

module.exports = router;
