import { Body, Controller, Get, Post } from '@nestjs/common';
import { IsMongoId, IsString } from 'class-validator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { MembershipsService } from './memberships.service';
class JoinCommunityDto { @IsString() @IsMongoId() communityId: string; }
@Controller('memberships')
export class MembershipsController {
  constructor(private memberships: MembershipsService) {}
  @Post() join(@Body() dto: JoinCommunityDto, @CurrentUser() user: any) { return this.memberships.create(dto.communityId, user.userId); }
  @Get('me') mine(@CurrentUser() user: any) { return this.memberships.findMine(user.userId); }
}
