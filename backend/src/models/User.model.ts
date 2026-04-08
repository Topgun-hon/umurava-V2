import mongoose, {Schema, Document} from "mongoose";

export interface IUser extends Document{
    email: string
    passwordHash: string
    name: string 
    role: "recruiter" | "admin"
    organization?: string
    cretedAt: Date
    updatedAt: Date
}

const UserSchema = new Schema<IUser>(
    {
        email: {type: String, required: true, unique: true},
        passwordHash: {type: String, required: true},
        name: {type: String, required: true},
        role: {type: String, required: true, enum: ["recruiter", "admin"]},
        organization: {type: String},      
    },
    {timestamps: true}
) 

export const User = mongoose.model<IUser>("User", UserSchema)