require('dotenv').config();

const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command('/studybuddy-ping', async ({ ack, respond }) => {
  await ack();
  await respond('🏓 StudyBuddy is running and ready to help students!');
});
app.command('/studybuddy-hello', async ({ ack, respond }) => {
  await ack();
  await respond('👋 Hello from StudyBuddy! hope your studies are going well today!');
});

app.command('/studybuddy-fact', async ({ ack, respond }) => {
  await ack();
  await respond('🧠 Fun fact: Octopuses have three hearts, blue blood and are very intelligent!');
});
(async () => {
  await app.start();
  console.log('⚡️ StudyBuddy is running and ready to help students/the people who are in need of assistance!');
})();
