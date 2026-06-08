require('dotenv').config();
const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply('🎓 ربات دستیار دانشجو');
});

bot.launch();
console.log('🚀 Student Bot Started');
