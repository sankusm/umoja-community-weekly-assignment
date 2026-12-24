import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Membership, MembershipSchema } from './schemas/membership.schema';
import { MembershipsController } from './memberships.controller';
import { MembershipsService } from './memberships.service';
@Module({ imports: [MongooseModule.forFeature([{ name: Membership.name, schema: MembershipSchema }])], controllers: [MembershipsController], providers: [MembershipsService], exports: [MongooseModule, MembershipsService] })
export class MembershipsModule {}
