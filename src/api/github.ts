import fs from 'node:fs';
import { App } from 'octokit';

// Read the private key
const privateKey = fs.readFileSync(process.env.PRIVATE_KEY_PATH, 'utf8');

// Initialize GitHub App instance
const githubApp = new App({
  appId: process.env.APP_ID,
  privateKey: privateKey,
  webhooks: {
    secret: process.env.WEBHOOK_SECRET,
  },
});

// Listen for new issues
githubApp.webhooks.on('issues.opened', async ({ octokit, payload }) => {
  console.log(`Issue opened: ${payload.issue.title}`);
});

export default githubApp;