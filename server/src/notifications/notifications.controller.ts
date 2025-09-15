import { Controller, Get } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Controller('notifications')
export class NotificationsController {
  @Get()
  getAll() {
    const filePath = path.join(__dirname, './../data/notifications.json'); // adjust path if needed
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  }
}
