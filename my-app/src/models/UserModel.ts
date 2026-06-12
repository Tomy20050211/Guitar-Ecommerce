import mongoose, {Schema} from "mongoose";



const UserSchema = new Schema ({

    email: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required:  true
    }
})


export default mongoose.models.UserDBLogin || mongoose.model("UserDBLogin", UserSchema)