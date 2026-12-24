import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Membership, MembershipDocument } from './schemas/membership.schema';
@Injectable()
export class MembershipsService {
  constructor(@InjectModel(Membership.name) private memberships: Model<MembershipDocument>) {}
  create(communityId: string, userId: string) { return this.memberships.findOneAndUpdate({ communityId: new Types.ObjectId(communityId), userId: new Types.ObjectId(userId) }, { $setOnInsert: { role: 'member' } }, { upsert: true, new: true, setDefaultsOnInsert: true }); }
  findMine(userId: string) { return this.memberships.find({ userId: new Types.ObjectId(userId) }).populate('communityId').exec(); }
}
