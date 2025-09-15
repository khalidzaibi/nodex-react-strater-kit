// src/users/users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, SafeUserDto, UserRole } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  // ✅ Return safe users only (no passwordHash)
  async findAll(): Promise<SafeUserDto[]> {
    const users = await this.userModel
    .find()
    .populate('detail')     // 1:1 relation
    .populate('documents')   // 1:N relation
    .select('-passwordHash')
    .lean()
    .exec();
    return users as SafeUserDto[];
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findById(id: string): Promise<SafeUserDto | null> {
    return this.userModel.findById(id).select('-passwordHash').lean<SafeUserDto>().exec();
  }

  async create(
    email: string,
    password: string,
    name?: string,
    role: UserRole = UserRole.USER,
  ): Promise<SafeUserDto> {
    const passwordHash = await bcrypt.hash(password, 10);
    const created = new this.userModel({ email, passwordHash, name, role });
    await created.save();

    // toJSON will already strip passwordHash because of schema override
    return created.toJSON() as SafeUserDto;
  }

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<SafeUserDto | null> {
    const update: Partial<User> = {};
    if (dto.name !== undefined) update.name = dto.name;
    if (dto.newPassword) update.passwordHash = await bcrypt.hash(dto.newPassword, 10);

    await this.userModel.updateOne({ _id: userId }, { $set: update }).exec();
    return this.findById(userId);
  }
}
