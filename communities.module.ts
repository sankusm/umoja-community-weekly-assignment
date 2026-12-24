import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Community, CommunitySchema } from './schemas/community.schema';
import { CommunitiesService } from './communities.service';
import { CommunitiesController } from './communities.controller';
import { CommunityRolesGuard } from './community-roles.guard';
import { Membership, MembershipSchema } from '../memberships/schemas/membership.schema';
@Module({ imports: [MongooseModule.forFeature([{ name: Community.name, schema: CommunitySchema }, { name: Membership.name, schema: MembershipSchema }])], providers: [CommunitiesService, CommunityRolesGuard], controllers: [CommunitiesController] })
export class CommunitiesModule {}
