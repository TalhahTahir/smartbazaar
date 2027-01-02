import mongoose from "mongoose"
const {Schema} = mongoose

const profileSchema = new Schema (
    {
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    displayName: {
        type: String,
        required: true
    },
    phone: {
        type: String,
    },
    avatarUrl: {
        type: String
    }
}, 
{timestamps: true}
);
export const Profile = mongoose.model("Profile", profileSchema)