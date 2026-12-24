import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CommunityRoles } from '../common/decorators/community-roles.decorator';
import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UpdateCommunityDto } from './dto/update-community.dto';
import { CommunityRolesGuard } from './community-roles.guard';
import { Public } from '../common/decorators/public.decorator';
@Controller('communities')
export class CommunitiesController {
  constructor(private communities: CommunitiesService) {}
  @Post() create(@Body() dto: CreateCommunityDto, @CurrentUser() user: any) { return this.communities.create(dto, user.userId); }
  @Public() @Get() findAll(@Query('q') query?: string) { return this.communities.findAll(query); }
  @Public() @Get(':id') findOne(@Param('id') id: string) { return this.communities.findOne(id); }
  @Patch(':id') @UseGuards(CommunityRolesGuard) @CommunityRoles('admin') update(@Param('id') id: string, @Body() dto: UpdateCommunityDto) { return this.communities.update(id, dto); }
}
