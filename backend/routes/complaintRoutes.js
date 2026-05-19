const express = require("express");

const router = express.Router();

const {
  createComplaint,
  getComplaints,
  updateComplaint,
  deleteComplaint,
  searchByLocation
} = require("../controllers/complaintController");

router.post("/", createComplaint);

router.get("/", getComplaints);

router.get(
  "/search/location",
  searchByLocation
);

router.put("/:id", updateComplaint);

router.delete("/:id", deleteComplaint);

module.exports = router;