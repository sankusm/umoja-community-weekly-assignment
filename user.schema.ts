import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
export type UserDocument = HydratedDocument<User>;
@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true }) email: string;
  @Prop({ required: true, select: false }) passwordHash: string;
  @Prop({ default: null, select: false }) refreshTokenHash?: string;
  @Prop({ trim: true }) name?: string;
  @Prop({ trim: true, maxlength: 500 }) bio?: string;
  @Prop({ trim: true, maxlength: 120 }) location?: string;
}
export const UserSchema = SchemaFactory.createForClass(User);
