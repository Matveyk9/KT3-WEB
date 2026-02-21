# KT3-WEB - Лабораторная работа 3 (CSRF)

## Установка

```bash
npm install
```

## Запуск

Уязвимая версия (без CSRF):

```bash
npm run start:vuln
```

Защищенная версия (только CSRF token):

```bash
npm run start:protected
```

Защищенная версия (CSRF token + Origin/Referer):

```bash
npm run start:protected:strict
```

## Часть 1: Уязвимость

1. Откройте `http://localhost:3000`.
2. Измените email через форму.
3. В режиме `start:vuln` сервер принимает POST без проверки источника.

## Часть 2: CSRF-атака

1. Оставьте приложение запущенным в уязвимом режиме.
2. Откройте `csrf-attack.html` в браузере.
3. Страница автоматически отправит POST на `/update-email`.
4. Email поменяется на `hacker@evil.com`.

## Часть 3: Защита

1. Запустите `npm run start:protected`.
2. В форме на `/` автоматически вставляется `_csrf` токен.
3. Повторите атаку через `csrf-attack.html`.
4. Запрос отклоняется (`403 CSRF token validation failed`), email не меняется.

## Публикация в GitHub

```bash
git init
git add .
git commit -m "lab3: CSRF vulnerable app, attack page and protection"
git branch -M main
git remote add origin https://github.com/Matveyk9/KT3-WEB.git
git push -u origin main
```
