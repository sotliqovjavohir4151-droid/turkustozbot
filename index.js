const TelegramBot = require('node-telegram-bot-api');

const token = '8610410504:AAFzCOZ2lyzGC2J75g0nDCEN_Zy5LiiD6JE';

const bot = new TelegramBot(token, {
  polling: true
});

// /start
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    'Turk Ustoz botiga xush kelibsiz! 📚',
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '📖 Ilovani ochish',
              web_app: {
                url: 'https://turkish-path--sotliqovjavohir.replit.app'
              }
            }
          ],
          [
            {
              text: '📢 Kanal',
              url: 'https://t.me/turkustoz'
            }
          ]
        ]
      }
    }
  );
});

// /kanal
bot.onText(/\/kanal/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    '📢 Rasmiy kanalimiz:',
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '📢 Kanalga o‘tish',
              url: 'https://t.me/turkustoz'
            }
          ]
        ]
      }
    }
  );
});

// /ilova
bot.onText(/\/ilova/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    '📖 Turk Ustoz ilovasi:',
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '📖 Ilovani ochish',
              web_app: {
                url: 'https://turkish-path--sotliqovjavohir.replit.app'
              }
            }
          ]
        ]
      }
    }
  );
});

// xatolarni ko'rsatish
bot.on('polling_error', (error) => {
  console.log(error);
});

console.log('✅ Turk Ustoz bot ishga tushdi!');
