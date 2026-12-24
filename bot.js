const mineflayer = require('mineflayer');
const express = require('express');

// 1. Web server so Render stays open for UptimeRobot
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send('AFK Bot is alive!'));
app.listen(PORT, '0.0.0.0', () => console.log(`Web server listening on ${PORT}`));

// 2. Your MCServerHost Server Settings
const botOptions = {
  host: 'altsmp.mcsh.gg',
  port: 25565,
  username: 'AFK_Bot',
  version: '1.20.4' // Fixed stable version to stop 26.1 disconnect
};

function createBot() {
  const bot = mineflayer.createBot(botOptions);

  bot.on('spawn', () => {
    console.log('Bot successfully joined altsmp.mcsh.gg!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('kicked', (reason) => console.log('Kicked for:', reason));
  bot.on('error', (err) => console.log('Error:', err.message));

  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 10s...');
    setTimeout(createBot, 10000);
  });
}

createBot();
