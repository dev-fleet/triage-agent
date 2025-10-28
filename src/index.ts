import { Hono } from 'hono'
import "dotenv/config";
import { createNodeMiddleware } from '@octokit/webhooks';
import githubApp from './api/github';

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

// Use the Octokit webhook middleware
app.use(createNodeMiddleware(githubApp.webhooks, { path: '/api/github/webhooks' }));


export default app
