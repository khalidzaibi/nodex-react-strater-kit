import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LoginActivity, LoginActivityDocument } from './schemas/login-activity.schema';
import { UAParser } from 'ua-parser-js';

@Injectable()
export class ActivityService {
  private readonly logger = new Logger(ActivityService.name);

  constructor(
    @InjectModel(LoginActivity.name) private activityModel: Model<LoginActivityDocument>,
  ) {}

  async recordLogin(userId: string, req: any) {
    try {
      const ip = (req.headers['x-forwarded-for'] as string) || req.ip;
      const uaString = req.headers['user-agent'] as string;
      const ua = uaString ? new UAParser(uaString) : null;

      const doc = {
        user: userId,
        ip,
        userAgent: uaString,
        browser: ua?.getBrowser().name,
        os: ua?.getOS().name,
        device: ua?.getDevice().model,
        language: req.headers['accept-language'],
        mac: req.headers['x-device-mac'], // only if client supplies
      };

      await this.activityModel.create(doc);
    } catch (err) {
      this.logger.error('Failed to record login activity', err);
    }
  }
}
