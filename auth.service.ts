import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService, private config: ConfigService) {}
  private accessSecret() { return this.config.get<string>('JWT_ACCESS_SECRET') || 'development-access-secret-change-me'; }
  private refreshSecret() { return this.config.get<string>('JWT_REFRESH_SECRET') || 'development-refresh-secret-change-me'; }
  private async issueTokens(userId: string) {
    const payload = { sub: userId };
    const accessToken = await this.jwt.signAsync(payload, { secret: this.accessSecret(), expiresIn: '15m' });
    const refreshToken = await this.jwt.signAsync(payload, { secret: this.refreshSecret(), expiresIn: '7d' });
    await this.users.setRefreshTokenHash(userId, await bcrypt.hash(refreshToken, 12));
    return { accessToken, refreshToken };
  }
  async register(dto: { email: string; password: string; name?: string }) {
    const user = await this.users.create({ email: dto.email, name: dto.name, passwordHash: await bcrypt.hash(dto.password, 12) });
    const tokens = await this.issueTokens(user.id);
    return { user: { id: user.id, email: user.email, name: user.name }, ...tokens };
  }
  async login(dto: { email: string; password: string }) {
    const user = await this.users.findByEmail(dto.email);
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) throw new UnauthorizedException('Invalid email or password');
    const tokens = await this.issueTokens(user.id);
    return { user: { id: user.id, email: user.email, name: user.name }, ...tokens };
  }
  async refresh(refreshToken: string) {
    if (!refreshToken) throw new UnauthorizedException('Refresh token is missing');
    try {
      const payload = await this.jwt.verifyAsync<{ sub: string }>(refreshToken, { secret: this.refreshSecret() });
      const user = await this.users.findByIdWithRefreshHash(payload.sub);
      if (!user?.refreshTokenHash || !(await bcrypt.compare(refreshToken, user.refreshTokenHash))) throw new UnauthorizedException('Invalid refresh token');
      return { user: { id: user.id, email: user.email, name: user.name }, ...(await this.issueTokens(user.id)) };
    } catch { throw new UnauthorizedException('Invalid or expired refresh token'); }
  }
  async logout(userId: string) { await this.users.setRefreshTokenHash(userId, null); }
}
