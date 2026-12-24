import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { COMMUNITY_ROLES_KEY, CommunityRole } from '../common/decorators/community-roles.decorator';
import { Membership, MembershipDocument } from '../memberships/schemas/membership.schema';
@Injectable()
export class CommunityRolesGuard implements CanActivate {
  constructor(private reflector: Reflector, @InjectModel(Membership.name) private memberships: Model<MembershipDocument>) {}
  async canActivate(context: ExecutionContext) {
    const roles = this.reflector.getAllAndOverride<CommunityRole[]>(COMMUNITY_ROLES_KEY, [context.getHandler(), context.getClass()]);
    if (!roles?.length) return true;
    const req = context.switchToHttp().getRequest();
    const communityId = req.params.id;
    const userId = req.user?.userId;
    if (!communityId || !userId || !Types.ObjectId.isValid(communityId)) throw new ForbiddenException('Community access denied');
    const membership = await this.memberships.findOne({ communityId: new Types.ObjectId(communityId), userId: new Types.ObjectId(userId) }).exec();
    if (!membership || !roles.includes(membership.role as CommunityRole)) throw new ForbiddenException('Only community admins can edit this community');
    return true;
  }
}
