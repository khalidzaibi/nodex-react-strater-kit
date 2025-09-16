import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './schemas/user.schema';
import { UserDetails, UserDetailsSchema } from './schemas/user-details.schema';
import { UserDocument, UserDocumentSchema } from './schemas/user-document.schema';
import { UserAccessToken, UserAccessTokenSchema } from './schemas/user-access-token.schema';

@Module({
  imports: [MongooseModule.forFeature([
    { name: User.name, schema: UserSchema },
    { name: UserDetails.name, schema: UserDetailsSchema },
    { name: UserDocument.name, schema: UserDocumentSchema },
    { name: UserAccessToken.name, schema: UserAccessTokenSchema },
  ])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
