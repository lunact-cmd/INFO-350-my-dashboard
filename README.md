MY PERSONAL DASHBOARD

A dashboard where you can save a profile, keep track of tasks,
and view users and posts from my own Express server.

Live app: https://info-360-my-dashboard.onrender.com/


FEATURES

- Save a profile with a name, email and favorite color
- Add, complete, delete, filter and sort tasks
- View users and posts from the server and star favorites
- Loading messages, error messages and a responsive layout


API

- GET /api/items gets the items
- POST /api/items saves a favorite


RUN IT ON YOUR COMPUTER

1. npm install
2. npm start
3. Open http://localhost:3000


DEPLOYMENT STEPS (RENDER)

1. Upload the project to a GitHub repository.
2. In Render, click New > Web Service and connect the repository.
3. Set the build command to npm install and the start command to npm start.
4. Choose the Free plan.
5. Add the environment variable and click Deploy web service.


ENVIRONMENT VARIABLE

GREETING is the text under the title. In Render, it is set on the
Environment page. After changing it, redeploy the app.


SPECIAL CONFIGURATION

None. Render sets the PORT by itself. The free plan can take about
a minute to load if nobody has visited in a while.


SCREENSHOTS

The screenshots are in the screenshots folder:
- live-app.png : application in the browser 
- render-deploy.png : terminal or platform interface
