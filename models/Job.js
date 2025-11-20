const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "interview", "selected", "rejected"],
      default: "pending",
    },
    jobType: {
      type: String,
      enum: ["full-time", "part-time", "internship", "contract"],
      default: "full-time",
    },
    appliedThrough: {
      type: String,
      enum: [
        "LinkedIn",
        "Naukri",
        "Company Website",
        "Referral",
        "Indeed",
        "Other",
      ],
      default: "Naukri",
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    note: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", JobSchema);
