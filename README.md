# My Personal Dashboard

A dashboard where you can save a profile, keep track of tasks, and view users and posts from my own Express server.

**Live app:** https://info-360-my-dashboard.onrender.com/

## Features

- Save a profile with a name, email and favorite color
- Add, complete, delete, filter and sort tasks
- View users and posts from the server and star favorites
- Loading messages, error messages and a responsive layout

## API

- `GET /api/items` gets the items
- `POST /api/items` saves a favorite

## Run it on your computer

1. `npm install`
2. `npm start`
3. Open http://localhost:3000

## Deployment steps (Render)

1. Upload the project to a GitHub repository.
2. In Render, click **New > Web Service** and connect the repository.
3. Set the build command to `npm install` and the start command to `npm start`.
4. Choose the **Free** plan.
5. Add the environment variable and click **Deploy web service**.

## Environment variable

`GREETING` is the text under the title. In Render, it is set on the **Environment** page. After changing it, redeploy the app.

## Special configuration

None. Render sets the `PORT` by itself. The free plan can take about a minute to load if nobody has visited in a while.

## Screenshots

Live app in the browser:

![Live app](screenshots/live-app.png)

Deployment on Render:

![Deployment](screenshots/render-deploy.png)
