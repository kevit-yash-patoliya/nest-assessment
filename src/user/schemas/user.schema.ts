import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument =HydratedDocument<User>;

// TASK 7 : Create Schema for the user model
@Schema()
export class User{
    @Prop()
    id:number

    @Prop()
    name:string
    @Prop()
    email:string
    @Prop()
    password:string
}

export const UserSchema = SchemaFactory.createForClass(User)