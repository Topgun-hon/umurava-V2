// models/ScreeningResult.ts
import mongoose, { Schema, Document, Types } from "mongoose";

interface IScreeningResultItem {
  candidateId: Types.ObjectId;
  rank?: number;
  overallScore?: number;
  skillsScore?: number;
  experienceScore?: number;
  educationScore?: number;
  relevanceScore?: number;
  strengths: string[];
  gaps: string[];
  recommendation?: string;
  disqualified?: boolean;
  disqualificationReason?: string;
}

export interface IScreeningResult extends Document {
  jobId: Types.ObjectId;
  sessionId: string;
  status: "pending" | "processing" | "complete" | "failed";
  totalScreened?: number;
  shortlistSize?: number;
  results: IScreeningResultItem[];
  geminiTokensUsed?: number;
  processingTimeMs?: number;
  createdAt: Date;
}

const ScreeningResultSchema = new Schema<IScreeningResult>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    sessionId: { type: String, required: true, unique: true },
    status: { type: String, enum: ["pending", "processing", "complete", "failed"], default: "pending" },
    totalScreened: Number,
    shortlistSize: Number,
    results: [
      {
        candidateId: { type: Schema.Types.ObjectId, ref: "Applicant" },
        rank: Number,
        overallScore: Number,
        skillsScore: Number,
        experienceScore: Number,
        educationScore: Number,
        relevanceScore: Number,
        strengths: [String],
        gaps: [String],
        recommendation: String,
        disqualified: Boolean,
        disqualificationReason: String,
      },
    ],
    geminiTokensUsed: Number,
    processingTimeMs: Number,
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// Indexes
ScreeningResultSchema.index({ jobId: 1 });
ScreeningResultSchema.index({ sessionId: 1 }, { unique: true });
ScreeningResultSchema.index({ status: 1 });
ScreeningResultSchema.index({ createdAt: -1 });

export const ScreeningResult = mongoose.model<IScreeningResult>("ScreeningResult", ScreeningResultSchema);