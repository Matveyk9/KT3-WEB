const express = require('express');
const cookieParser = require('cookie-parser');
const csrf = require('csurf');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');

// "База данных" пользователя
let user = {
  id: 1,
  email: 'user@example.com',
};

// Флаг защиты: false -> уязвимая версия, true -> защита включена
const enableCsrfProtection = process.env.CSRF_PROTECTION === 'true';
// Доп. защита: проверка Origin/Referer
const enableOriginCheck = process.env.ORIGIN_CHECK === 'true';
const allowedOrigin = `http://localhost:${port}`;

if (enableCsrfProtection) {
  const csrfProtection = csrf({ cookie: true });
  app.use(csrfProtection);
}

// Главная страница с формой
app.get('/', (req, res) => {
  res.render('profile', {
    email: user.email,
    csrfToken: enableCsrfProtection ? req.csrfToken() : null,
    csrfEnabled: enableCsrfProtection,
  });
});

// Обработчик смены email
app.post('/update-email', (req, res) => {
  if (enableOriginCheck) {
    const origin = req.get('origin');
    const referer = req.get('referer');
    const originValid = origin ? origin === allowedOrigin : false;
    const refererValid = referer ? referer.startsWith(`${allowedOrigin}/`) : false;

    if (!originValid && !refererValid) {
      return res.status(403).send('Origin/Referer validation failed');
    }
  }

  user.email = req.body.email;
  res.redirect('/');
});

if (enableCsrfProtection) {
  app.use((err, req, res, next) => {
    if (err.code === 'EBADCSRFTOKEN') {
      return res.status(403).send('CSRF token validation failed');
    }

    next(err);
  });
}

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
  console.log(`CSRF защита: ${enableCsrfProtection ? 'включена' : 'выключена'}`);
  console.log(`Origin/Referer проверка: ${enableOriginCheck ? 'включена' : 'выключена'}`);
});
