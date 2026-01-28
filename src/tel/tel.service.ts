import { Injectable, OnModuleInit } from '@nestjs/common';
import { Telegraf } from 'telegraf';
import axios from 'axios';
import * as crypto from 'crypto';

@Injectable()
export class TelService implements OnModuleInit {
  private bot: Telegraf;

  constructor() {
    this.bot = new Telegraf('8447792680:AAHSX7v38bMzmQH_OUWSv_9jpCE8VK2Ttd8');
  }

  async onModuleInit() {

    function generateName(): string {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
      const numbers = '0123456789';

      const first =
        letters[Math.floor(Math.random() * letters.length)] +
        letters[Math.floor(Math.random() * letters.length)];

      let digits = '';
      for (let i = 0; i < 5; i++) {
        digits += numbers[Math.floor(Math.random() * numbers.length)];
      }

      return first + digits;
    }

    function replaceRemote(config: string): string {
      return config.replace(
        /^remote\s+.+?\s+\d+/m,
        'remote info.jettingwire.xyz 1094'
      );
    }

    // تابع برای ارسال دکمه ساخت VPN
    function sendCreateButton(ctx: any) {
      ctx.reply(
        'برای ساخت VPN دکمه زیر را بزنید:',
        {
          reply_markup: {
            inline_keyboard: [
              [{ text: '🚀 ساخت VPN', callback_data: 'CREATE_VPN' }]
            ]
          }
        }
      );
    }

    // ==================== START ====================
    this.bot.start((ctx) => {
      ctx.reply('👋 خوش آمدید!');
      sendCreateButton(ctx);
    });

    // ==================== CREATE VPN ====================
    this.bot.action('CREATE_VPN', async (ctx) => {
      try {
        await ctx.reply('⏳ در حال ساخت VPN ...');

        const publicKey = crypto.randomBytes(16).toString('hex');
        const url = `http://84.200.24.131:3080/create?publicKey=${publicKey}`;

        const res = await axios.get(url, { responseType: 'text' });
        const newConfig = replaceRemote(res.data);
        const name = generateName();

        await ctx.replyWithDocument({
          source: Buffer.from(newConfig, 'utf-8'),
          filename: `${name}.ovpn`,
        });

        // ✅ بعد از ارسال فایل، دوباره دکمه ساخت VPN را نمایش بده
        sendCreateButton(ctx);

      } catch (error) {
        console.error(error);
        await ctx.reply('❌ خطا در ساخت VPN');
        // حتی در صورت خطا هم میشه دکمه رو دوباره نشون داد
        sendCreateButton(ctx);
      }
    });

    // ==================== LAUNCH BOT ====================
    this.bot.launch();

    process.once('SIGINT', () => this.bot.stop('SIGINT'));
    process.once('SIGTERM', () => this.bot.stop('SIGTERM'));
  }
}
