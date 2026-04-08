import mongoose, {Schema, Document, Types} from "mongoose";

export interface IJob extends Document{
    title: string
    department?: string
    location?: string 
    emplomentType?: string
    experienceLevel?: string
    description?: string
    resiponsibilities?: string
    qualifications?: string 
    mustHaveSkills: [String]
    niceTohaveSkills: [String]
    screeningQuestion: [String]
    dealBreakers: [String]
    shortListSize: 10 | 20
    status: "draft" | "active" | "complete"
    createdBy: Types.ObjectId
    applicantCount: number
    shortlistedCount: number
    cretedAt: Date
    updatedAt: Date
}

const JobSchema = new Schema<IJob>(
    {
    title: {type: String, required: true},
    department: String,
    location: String ,
    emplomentType: String,
    experienceLevel: String,
    description: String,
    resiponsibilities: String,
    qualifications: String, 
    mustHaveSkills: [String],
    niceTohaveSkills: [String],
    screeningQuestion: [String],
    dealBreakers: [String],
    shortListSize: { type: Number, enum: [10, 20], default: 10 },
    status:  { type: String, enum: ["draft", "active", "screening", "complete"], default: "draft" },
    createdBy: {type: Schema.Types.ObjectId, ref: "User", required: true},
    applicantCount: {type: Number, default: 0},
    shortlistedCount: {type: Number, default: 0}
    },
    {timestamps: true}
) 

export const Job = mongoose.model<IJob>("Job", JobSchema)