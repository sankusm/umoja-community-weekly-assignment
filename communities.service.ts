import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Community, CommunityDocument } from './schemas/community.schema';
import { Membership, MembershipDocument } from '../memberships/schemas/membership.schema';
@Injectable()
export class CommunitiesService {
  constructor(@InjectModel(Community.name) private communities: Model<CommunityDocument>, @InjectModel(Membership.name) private memberships: Model<MembershipDocument>) {}
  async create(dto: { name: string; description?: string }, userId: string) {
    const community = await this.communities.create({ ...dto, createdBy: new Types.ObjectId(userId) });
    await this.memberships.findOneAndUpdate({ communityId: community._id, userId: new Types.ObjectId(userId) }, { role: 'admin' }, { upsert: true, new: true, setDefaultsOnInsert: true });
    return community;
  }
  findAll(query?: string) {
    const safeQuery = query?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const filter = safeQuery ? { $or: [{ name: { $regex: safeQuery, $options: 'i' } }, { description: { $regex: safeQuery, $options: 'i' } }] } : {};
    return this.communities.find(filter).sort({ name: 1 }).exec();
  }
  findOne(id: string) { return this.communities.findById(id).exec(); }
  async update(id: string, dto: { name?: string; description?: string }) {
    const community = await this.communities.findByIdAndUpdate(id, dto, { new: true, runValidators: true }).exec();
    if (!community) throw new NotFoundException('Community not found');
    return community;
  }
}
