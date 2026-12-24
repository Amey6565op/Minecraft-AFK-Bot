const mineflayer = require('mineflayer');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send('altsmp AFK Bot is alive!'));
app.listen(PORT, '0.0.0.0', () => console.log(`Web server listening on ${PORT}`));

const botOptions = {
  host: 'altsmp.mcsh.gg',
  port: 25565,
  username: 'altsmp',
  version: '1.20.4'
};

function createBot() {
  const bot = mineflayer.createBot(botOptions);
  let moveTimer = null;

  bot.on('spawn', () => {
    console.log('altsmp bot successfully joined altsmp.mcsh.gg!');

    // Human-like random movement every 20 seconds so it is not kicked for idling
    moveTimer = setInterval(() => {
      const yaw = Math.random() * Math.PI * 2;
      const pitch = (Math.random() - 0.5) * Math.PI * 0.5;
      bot.look(yaw, pitch);

      const actions = ['forward', 'back', 'left', 'right', 'jump', 'sneak'];
      const action = actions[Math.floor(Math.random() * actions.length)];
      bot.setControlState(action, true);
      setTimeout(() => bot.setControlState(action, false), 600);
    }, 20000);
  });

  bot.on('kicked', (reason) => console.log('Kicked for:', reason));
  bot.on('error', (err) => console.log('Error:', err.message));

  bot.on('end', () => {
    if (moveTimer) clearInterval(moveTimer);
    console.log('Disconnected. Reconnecting in 30s...');
    setTimeout(createBot, 30000);
  });
}

createBot();
