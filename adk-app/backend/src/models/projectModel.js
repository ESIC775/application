import mongoose from "mongoose";

const fileSchema = mongoose.Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  type: { type: String }, // 'pdf', 'image', 'zip', etc.
  uploadedAt: { type: Date, default: Date.now },
});

const invoiceSchema = mongoose.Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ["paid", "unpaid", "pending"], default: "unpaid" },
  issuedAt: { type: Date, default: Date.now },
});

const projectSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["pending", "in_progress", "completed", "cancelled"],
      default: "pending",
    },
    deadline: { type: Date },
    steps: [{ type: String }],
    currentStep: { type: Number, default: 0 },
    deliverables: [fileSchema],
    invoices: [invoiceSchema],
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
