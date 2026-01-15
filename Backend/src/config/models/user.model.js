import mongoose, {schema} from "mongoose";

const userSchema =new Schema(
    {
        username: {
            type: string,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            minLength: 10,
            maxLength: 10,

        },
        password:{
type:string,
required: true,
unique: true,
 minLength: 6,
 maxLength: 50,
        },
        email:{
type: string,
required: true,
unique: true,
 lowercase: true,

        }
    },
    {
    timestamps: true,
    }
)
export const User = mongoose.model("User", userSchema)