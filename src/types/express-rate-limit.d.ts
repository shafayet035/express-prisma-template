// Type augmentation for express-rate-limit's added request fields
import type { RateLimitInfo } from 'express-rate-limit';

declare module 'express-serve-static-core' {
  interface Request {
    rateLimit?: RateLimitInfo;
  }
}
