import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

@Schema({ timestamps: true, toJSON: { virtuals: true, versionKey: false } })
export class User {
  _id: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ trim: true })
  name?: string;

  @Prop({ type: String, enum: UserRole, default: UserRole.USER })
  role: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Virtual populate: link to user_details
UserSchema.virtual('detail', {
  ref: 'UserDetails',
  localField: '_id',
  foreignField: 'user',
  justOne: true,   // one-to-one
});

// Virtual populate: link to user_documents
UserSchema.virtual('documents', {
  ref: 'UserDocument',
  localField: '_id',
  foreignField: 'user',
});

// Hide passwordHash when serialized
(UserSchema as any).methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  return obj;
};

export class SafeUserDto {
  _id: string;
  email: string;
  name?: string;
  role: UserRole;
}