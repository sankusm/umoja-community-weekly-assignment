import { Body, Controller, Get, Patch } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get('me') me(@CurrentUser() user: any) { return this.users.findById(user.userId); }
  @Patch('me') updateMe(@CurrentUser() user: any, @Body() dto: UpdateProfileDto) { return this.users.updateProfile(user.userId, dto); }
}
