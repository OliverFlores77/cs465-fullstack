// reads the secret from the .env file
require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
// needed so handlebars partials work
var handlebars = require('hbs');

// changed these paths because routes moved into app_server
var indexRouter = require('./app_server/routes/index');
var usersRouter = require('./app_server/routes/users');
// new router for the travel page
var travelRouter = require('./app_server/routes/travel');
// new router for the api
var apiRouter = require('./app_api/routes/index');

// Bring in the database
require('./app_api/models/db');

// Wire in our authentication module
var passport = require('passport');
require('./app_api/config/passport');

var app = express();

// view engine setup
// views folder is now inside app_server
app.set('views', path.join(__dirname, 'app_server', 'views'));

// tells handlebars where the partials (header and footer) are
handlebars.registerPartials(__dirname + '/app_server/views/partials');

app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(passport.initialize());

// Enable CORS so the Angular admin site (port 4200) can call the api
app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);
// connects the /travel url to the travel router
app.use('/travel', travelRouter);
// connects the /api url to the api router
app.use('/api', apiRouter);

// Catch unauthorized error and create 401
app.use((err, req, res, next) => {
  if(err.name === 'UnauthorizedError') {
    res
      .status(401)
      .json({"message": err.name + ": " + err.message});
  } else {
    next(err); // any other error goes on to the normal error handler
  }
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
