import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import * as mongoose from 'mongoose';

export type LoginActivityDocument = HydratedDocument<LoginActivity>;

@Schema({ collection: 'login_activities', timestamps: true })
export class LoginActivity {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  user: mongoose.Types.ObjectId;

  @Prop()
  ip?: string;

  @Prop()
  userAgent?: string;

  @Prop()
  browser?: string;

  @Prop()
  os?: string;

  @Prop()
  device?: string;

  @Prop()
  mac?: string; // only if client sends

  @Prop()
  language?: string;
}

export const LoginActivitySchema = SchemaFactory.createForClass(LoginActivity);
