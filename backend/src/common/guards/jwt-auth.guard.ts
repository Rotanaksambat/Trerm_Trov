import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

/**
 * Same as JwtAuthGuard but never blocks the request — it just attaches
 * req.user when a valid token is present. Used on endpoints like "create
 * comparison" that work for guests but personalize/save history when
 * the shopper happens to be logged in.
 */
@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any) {
    return user || null;
  }
}
