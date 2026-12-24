import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
const COOKIE = 'refreshToken';
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}
  private cookieOptions() { return { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/api/auth', maxAge: 7 * 24 * 60 * 60 * 1000 }; }
  private send(res: Response, result: any) { res.cookie(COOKIE, result.refreshToken, this.cookieOptions()); return { user: result.user, accessToken: result.accessToken }; }
  @Public() @Post('register') async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) res: Response) { return this.send(res, await this.auth.register(dto)); }
  @Public() @Post('login') async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) { return this.send(res, await this.auth.login(dto)); }
  @Public() @Post('refresh') async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) { return this.send(res, await this.auth.refresh(req.cookies?.[COOKIE])); }
  @Post('logout') async logout(@CurrentUser() user: any, @Res({ passthrough: true }) res: Response) { await this.auth.logout(user.userId); res.clearCookie(COOKIE, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/auth' }); return { message: 'Logged out successfully' }; }
}
