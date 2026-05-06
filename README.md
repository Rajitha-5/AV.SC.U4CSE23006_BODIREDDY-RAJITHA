# Notification Management Backend

## Project Description
This is a backend notification management system built using Node.js and Express.js.

The project supports CRUD operations, filtering, unread notifications, priority-based notifications, and top-N notifications.

---

## Technologies Used
- Node.js
- Express.js
- JavaScript

---

## Folder Structure

AFFORDMED-BACKEND/
│
├── controllers/
│ └── notificationController.js
│
├── routes/
│ └── notificationRoutes.js
│
├── services/
│ └── notificationService.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md

---

## API Endpoints

### GET All Notifications
GET /notifications

### CREATE Notification
POST /notifications

### MARK Notification as Read
PUT /notifications/:id

### DELETE Notification
DELETE /notifications/:id

### FILTER Notifications by Type
GET /notifications/type/:type

### GET Unread Notifications
GET /notifications/unread

### GET Priority Notifications
GET /notifications/priority

### GET Top N Notifications
GET /notifications/top?n=2

---

## Features
- CRUD APIs
- Filter Notifications
- Unread Notifications
- Priority Sorting
- Top-N Notifications
- Modular Architecture

---

## Run Project

Install dependencies:

npm install

Start server:

node server.js

Server runs on:

http://localhost:3000