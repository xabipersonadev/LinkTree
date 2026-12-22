import moongose, { Schema } from 'mongoose';

export interface IUser {
    handle: string
    name: string;
    password: string;
    email: string;
}

const userSchema = new Schema({
    handle: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,     
        trim: true,
        unique: true,
        lowercase: true
    }
});

const User = moongose.model<IUser>('User', userSchema);

export default User;