import { Markup, Telegraf } from "telegraf";

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN!);

bot.start((ctx) => {
  ctx.reply(
    "Pilih mode:",
    Markup.keyboard([["Mode Posting"], ["Mode Lihat"]]).resize(),
  );
});

export { bot };
