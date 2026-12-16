export interface RefreshTokenRecord {
  jti: string;
  userId: string;
  expiresAt: Date;
}

export interface RefreshTokenRepository {
  insert(token: RefreshTokenRecord): Promise<void>;
  consume(jti: string, userId: string, now: Date): Promise<boolean>;
  delete(jti: string): Promise<void>;
}

export function createRefreshTokenStore(
  isMongoEnabled: () => boolean,
  repository: RefreshTokenRepository,
) {
  const fallbackTokens = new Map<string, { userId: string; expiresAt: number }>();

  return {
    async insert(token: RefreshTokenRecord): Promise<void> {
      if (isMongoEnabled()) {
        await repository.insert(token);
        return;
      }

      fallbackTokens.set(token.jti, {
        userId: token.userId,
        expiresAt: token.expiresAt.getTime(),
      });
    },

    async consume(
      jti: string,
      userId: string,
      now = new Date(),
    ): Promise<boolean> {
      if (isMongoEnabled()) {
        return repository.consume(jti, userId, now);
      }

      const token = fallbackTokens.get(jti);
      if (!token || token.userId !== userId || token.expiresAt <= now.getTime()) {
        if (token && token.expiresAt <= now.getTime()) fallbackTokens.delete(jti);
        return false;
      }

      fallbackTokens.delete(jti);
      return true;
    },

    async delete(jti: string): Promise<void> {
      if (isMongoEnabled()) {
        await repository.delete(jti);
        return;
      }

      fallbackTokens.delete(jti);
    },
  };
}
