const Application = require("../models/Application");

const ALLOWED_STATUSES = [
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
  "Ghosted",
];

async function getAllApplications(req, res) {
  const userId = req.user.userId;

  const applications = await Application.find({ userId });
  return res.status(200).json({ success: true, data: applications });
}

async function getApplicationById(req, res) {
  const userId = req.user.userId;
  const { id } = req.params;

  const application = await Application.findOne({ _id: id, userId });
  if (!application) {
    return res.status(404).json({ success: false, message: "Application not found" });
  }

  return res.status(200).json({ success: true, data: application });
}

async function createApplication(req, res) {
  const userId = req.user.userId;

  const application = await Application.create({
    userId,
    company: req.body.company,
    role: req.body.role,
    status: req.body.status, // optional; default is "Applied" in the model
    appliedDate: req.body.appliedDate,
    assessmentDeadline: req.body.assessmentDeadline,
    jobUrl: req.body.jobUrl,
    notes: req.body.notes,
  });

  return res.status(201).json({ success: true, data: application });
}

async function updateApplication(req, res) {
  const userId = req.user.userId;
  const { id } = req.params;

  const updated = await Application.findOneAndUpdate(
    { _id: id, userId },
    {
      $set: {
        company: req.body.company,
        role: req.body.role,
        status: req.body.status,
        appliedDate: req.body.appliedDate,
        assessmentDeadline: req.body.assessmentDeadline,
        jobUrl: req.body.jobUrl,
        notes: req.body.notes,
        lastUpdated: new Date(),
        reminderSent: req.body.reminderSent,
      },
    },
    { new: true }
  );

  if (!updated) {
    return res.status(404).json({ success: false, message: "Application not found" });
  }

  return res.status(200).json({ success: true, data: updated });
}

async function deleteApplication(req, res) {
  const userId = req.user.userId;
  const { id } = req.params;

  const result = await Application.deleteOne({ _id: id, userId });
  if (result.deletedCount === 0) {
    return res.status(404).json({ success: false, message: "Application not found" });
  }

  return res.status(200).json({ success: true, message: "Application deleted" });
}

async function updateStatus(req, res) {
  const userId = req.user.userId;
  const { id } = req.params;
  const { status } = req.body;

  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Must be one of: ${ALLOWED_STATUSES.join(", ")}`,
    });
  }

  const updated = await Application.findOneAndUpdate(
    { _id: id, userId },
    {
      $set: {
        status,
        lastUpdated: new Date(),
        reminderSent: false,
      },
    },
    { new: true }
  );

  if (!updated) {
    return res.status(404).json({ success: false, message: "Application not found" });
  }

  return res.status(200).json({ success: true, data: updated });
}

module.exports = {
  getAllApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  updateStatus,
};

