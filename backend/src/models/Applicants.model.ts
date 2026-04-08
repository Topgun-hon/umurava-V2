
import mongoose, { Schema, Document, Types } from "mongoose";

export interface IApplicant extends Document {
  jobId: Types.ObjectId;
  source: "umurava" | "external";
  name: string;
  email: string;
  currentRole?: string;
  currentCompany?: string;
  location?: string;
  yearsOfExperience?: number;
  skills: string[];
  education?: Record<string, any>;
  summary?: string;
  resumeText?: string;
  resumeUrl?: string;
  rawData?: Record<string, any>;
  createdAt: Date;
}

const ApplicantSchema = new Schema<IApplicant>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    source: { type: String, enum: ["umurava", "external"], required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    currentRole: String,
    currentCompany: String,
    location: String,
    yearsOfExperience: Number,
    skills: [String],
    education: Schema.Types.Mixed,
    summary: String,
    resumeText: String,
    resumeUrl: String,
    rawData: Schema.Types.Mixed,
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);


ApplicantSchema.index({ jobId: 1 });
ApplicantSchema.index({ source: 1 });
ApplicantSchema.index({ skills: 1 });

export const Applicant = mongoose.model<IApplicant>("Applicant", ApplicantSchema);