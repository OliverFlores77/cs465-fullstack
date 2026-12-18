# Travlr Getaways: CS 465 Full Stack Project

A travel booking web application built with the MEAN stack (MongoDB, Express, Angular, and Node.js) for the client Travlr Getaways.

## What it includes

- **Customer website** (Express and Handlebars) at `http://localhost:3000/travel`, which shows the trips stored in the database.
- **REST API** (Express and Mongoose) at `/api`, with endpoints to list trips, get one trip, add, update, and delete a trip, register a user, and log in.
- **Admin single-page application** (Angular) at `http://localhost:4200`, with a login page, trip cards, and forms to add and edit trips.
- **Security:** passwords are stored as salted hashes, logins return a JSON Web Token, and the endpoints that change data need a valid token.

## Project structure

```
app.js          Express app setup
app_server/     customer website (routes, controllers, Handlebars views)
app_api/        REST API (routes, controllers, Mongoose models, passport config)
app_admin/      Angular admin single-page application
data/           trips.json seed data
public/         images and stylesheet for the customer website
```

## How to run

1. Install MongoDB and start it on localhost.
2. In the project folder, run `npm install`.
3. In the `app_admin` folder, run `npm install`.
4. Create a file named `.env` in the project folder (it is not stored in GitHub) with one line: `JWT_SECRET=` followed by any long random text.
5. Load the three starter trips (only needed once): `node ./app_api/models/seed`
6. Start Express (port 3000) in the project folder: `npm start`
7. Start Angular (port 4200) in the `app_admin` folder: `npm start`
8. Create an admin login once, with Postman: `POST http://localhost:3000/api/register` with the body fields `name`, `email`, and `password` (x-www-form-urlencoded). Register an email only once.
9. Open `http://localhost:3000/travel` for the customer site and `http://localhost:4200` for the admin site. Use **Log In** to see the Add, Edit, and Delete Trip buttons.

## Branches

Each branch marks a stage of the build: `module1` (Express and static HTML), `module2` (MVC routing), `module3` (Handlebars and JSON), `module4` (MongoDB and Mongoose), `module5` (REST API), `module6` (Angular SPA), and `module7` (security). The final code is on `module7` and `main`.

---

# Journal Reflection

## Architecture

**Compare and contrast the types of front-end development you used (Express HTML, JavaScript, and the SPA).**

I used three kinds of front-end work. The customer website is Express with Handlebars. When someone goes to `/travel`, the server fills a template with trip data and sends back a finished HTML page, so every click is a new request for a whole page. That is simple and reliable, which suits a public page that mostly shows information. JavaScript in the browser can add small behaviors to a page that has already loaded, but by itself it does not organize screens, data, or routes. (JavaScript was also the language on the server, since Node.js runs it, so the whole stack used one language.) The single-page application, built with Angular, is a JavaScript application that loads once and then runs in the browser. It handles its own routes, forms, and API calls, and it updates only the parts of the screen that change. That made it a better fit for the admin site, where an administrator logs in and adds, edits, and deletes trips. The trade-off is that Angular needs more setup and tools and depends on the API running, while Express pages are quicker to build.

**Why did the backend use a NoSQL MongoDB database?**

A trip is naturally a single document: a code, a name, a length, a start date, a resort, a price, an image, and a description. MongoDB stores that as a JSON-like document, so the data looks the same in the database, the API, and the front end, and nothing has to be translated between tables and objects. It also works well with Node through Mongoose, and it is flexible. In Module 4, I added new fields to the trips without rebuilding any tables. The trade-off is that MongoDB has no joins, so things like bookings that connect customers to trips would need careful planning.

## Functionality

**How is JSON different from JavaScript, and how does JSON tie the front end and back end together?**

JavaScript is a programming language that can run logic, such as functions and loops. JSON is only a text format for data. It has names in double quotes and values like strings, numbers, arrays, and objects, with no functions or comments. JSON ties the pieces together because every layer uses it. The seed file `trips.json` holds the data, MongoDB stores it as documents, Mongoose gives the server objects to work with, Express sends it out with `res.json()`, Angular turns it into `Trip` objects through `HttpClient`, and Handlebars shows it in templates. Postman requests and responses use it too, so I could test the same data I saw on the screen.

**Instances when I refactored code, and the benefits of reusable UI components.**

- **Module 2:** I moved the routes and views into `app_server` and added controllers, so the site followed the MVC pattern. I also split the header and footer into Handlebars partials.
- **Module 3:** I replaced the hard-coded trips in the HTML with a Handlebars loop over `trips.json`.
- **Modules 4 and 5:** I replaced the JSON file with the MongoDB database and moved the data access into a separate `app_api`. The travel controller now gets its trips from `/api/trips`.
- **Module 6:** I turned the trip display into a reusable trip card component and moved the API calls into a trip data service.
- **Module 7:** I added an authentication service and an interceptor, so the token is added to every API call in one place. I also hid the Add, Edit, and Delete buttons unless the user is logged in.

Reusable components mean that I write something once and use it everywhere. One trip card shows every trip, and the navbar and forms are shared across screens. That keeps the look consistent, cuts down on repeated code, and lets me fix or change something in one place.

## Testing

**Methods, endpoints, and security in a full stack application.**

A method says what I want to do: GET reads data, POST creates it, PUT updates it, and DELETE removes it. An endpoint is the address I do it to, such as `/api/trips` or `/api/trips/:tripCode`. The same address can do different things depending on the method, so testing needs to cover both. I tested with Postman before building the screens: GET for the list and for one trip, POST to add a trip, PUT to update it, and DELETE to remove it. I also tested the negative cases: a trip code that does not exist, a wrong password, a missing token, and a changed token.

Security made the testing harder. The endpoints that change data need a token, so I had to register a user, log in to get the token, paste it into Postman as a Bearer token, and log in again when it expired after an hour. Testing in the browser added another layer, because the browser enforces CORS and Postman does not. Something could work in Postman and still fail in Angular until the API allowed the Authorization header. Testing also has to prove that a blocked request is really blocked. The token check I ended up with stops at the 401 instead of continuing to the controller. (The guide's version let the request continue after sending the 401, so I changed it.) I used the Express terminal and MongoDB Compass to confirm what each request actually did.

## Reflection

**How has this course helped me reach my professional goals?**

My background is IT support in the military, where I troubleshoot network and computer problems, and before this course my only web experience was a basic HTML class in high school. This course showed me what is behind the systems I support. I went from never using Node.js to building a full stack application. I learned Node and Express with MVC routing, Handlebars templates, MongoDB with Mongoose schemas, a REST API, an Angular single-page application with components and services, and login security with JSON Web Tokens. I also learned tools that employers expect: Git and GitHub with a branch for each module, Postman for API testing, MongoDB Compass, and a software design document with diagrams. The skill I value most is tracing a problem across layers, from the browser to the API to the database, which builds on my support experience. I believe this makes me a stronger candidate for development roles after the military.
