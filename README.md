# MFO Push Server

Небольшой Node.js сервер для отправки push-уведомлений через Firebase Cloud Messaging
для твоего чат-приложения.

## Структура проекта

```text
mfo_server/
  server.js
  package.json
  service-account.json  ← сюда нужно положить настоящий файл из Firebase
  .gitignore
  README.md
```

## Подготовка

1. Скачай `service-account` JSON в консоли Firebase:
   * Project settings → Service accounts → Generate new private key
2. Переименуй его в `service-account.json`
3. Положи рядом с `server.js`.

## Локальный запуск

```bash
npm install
npm start
```

После старта сервер будет доступен по адресу:

```
http://localhost:4000/
```

Должен ответить:

```
MFO Push Server is running!
```

## Эндпоинт для отправки пушей

`POST /sendReply`

Тело запроса (JSON):

```json
{
  "token": "FCM_ТОКЕН_ПОЛУЧАТЕЛЯ",
  "title": "Имя отправителя",
  "body": "Текст сообщения"
}
```

Сервер отправит push-уведомление через Firebase Admin SDK.
