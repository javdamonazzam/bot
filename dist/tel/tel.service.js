"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelService = void 0;
const common_1 = require("@nestjs/common");
const telegraf_1 = require("telegraf");
const axios_1 = require("axios");
const crypto = require("crypto");
let TelService = class TelService {
    bot;
    constructor() {
        this.bot = new telegraf_1.Telegraf('8447792680:AAHSX7v38bMzmQH_OUWSv_9jpCE8VK2Ttd8');
    }
    async onModuleInit() {
        function generateName() {
            const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
            const numbers = '0123456789';
            const first = letters[Math.floor(Math.random() * letters.length)] +
                letters[Math.floor(Math.random() * letters.length)];
            let digits = '';
            for (let i = 0; i < 5; i++) {
                digits += numbers[Math.floor(Math.random() * numbers.length)];
            }
            return first + digits;
        }
        function replaceRemote(config) {
            return config.replace(/^remote\s+.+?\s+\d+/m, 'remote info.jettingwire.xyz 1094');
        }
        function sendCreateButton(ctx) {
            ctx.reply('برای ساخت VPN دکمه زیر را بزنید:', {
                reply_markup: {
                    inline_keyboard: [
                        [{ text: '🚀 ساخت VPN', callback_data: 'CREATE_VPN' }]
                    ]
                }
            });
        }
        this.bot.start((ctx) => {
            ctx.reply('👋 خوش آمدید!');
            sendCreateButton(ctx);
        });
        this.bot.action('CREATE_VPN', async (ctx) => {
            try {
                await ctx.reply('⏳ در حال ساخت VPN ...');
                const publicKey = crypto.randomBytes(16).toString('hex');
                const url = `http://84.200.24.131:3080/create?publicKey=${publicKey}`;
                const res = await axios_1.default.get(url, { responseType: 'text' });
                const newConfig = replaceRemote(res.data);
                const name = generateName();
                await ctx.replyWithDocument({
                    source: Buffer.from(newConfig, 'utf-8'),
                    filename: `${name}.ovpn`,
                });
                sendCreateButton(ctx);
            }
            catch (error) {
                console.error(error);
                await ctx.reply('❌ خطا در ساخت VPN');
                sendCreateButton(ctx);
            }
        });
        this.bot.launch();
        process.once('SIGINT', () => this.bot.stop('SIGINT'));
        process.once('SIGTERM', () => this.bot.stop('SIGTERM'));
    }
};
exports.TelService = TelService;
exports.TelService = TelService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TelService);
//# sourceMappingURL=tel.service.js.map