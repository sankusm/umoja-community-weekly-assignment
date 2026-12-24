import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private users: Model<UserDocument>) {}
  async create(data: { email: string; passwordHash: string; name?: string }) {
    if (await this.users.exists({ email: data.email.toLowerCase() })) throw new ConflictException('Email is already registered');
    return this.users.create({ ...data, email: data.email.toLowerCase() });
  }
  findByEmail(email: string) { return this.users.findOne({ email: email.toLowerCase() }).select('+passwordHash +refreshTokenHash').exec(); }
  findById(id: string) { return this.users.findById(id).select('-passwordHash -refreshTokenHash').exec(); }
  async updateProfile(id: string, data: { name?: string; bio?: string; location?: string }) {
    const user = await this.users.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true }).select('-passwordHash -refreshTokenHash').exec();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }
  async setRefreshTokenHash(id: string, hash: string | null) {
    const result = await this.users.findByIdAndUpdate(id, { refreshTokenHash: hash }, { new: true }).exec();
    if (!result) throw new NotFoundException('User not found');
    return result;
  }
  async findByIdWithRefreshHash(id: string) { return this.users.findById(new Types.ObjectId(id)).select('+refreshTokenHash').exec(); }
}
