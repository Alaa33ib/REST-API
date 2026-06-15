# Native Node.js REST API (No Express)

A lightweight REST API built using native Node.js core modules. This project demonstrates backend routing, event-driven data streams, and manual file database mutations without relying on frameworks like Express.

---

## Features

* Zero Frameworks: Uses only core Node.js modules (http and fs/promises).
* Stream Handling: Intercepts raw data chunks using event listeners (req.on('data'), req.on('end')).
* File Persistence: Reads from and writes directly to a local userData.json database file.

---

## API Endpoints

### 1. Get All Users
* URL: /users
* Method: GET
* Response Code: 200 OK
* Response Body Example: [{"message": "Here is the list of users"}, [{"id": "1", "name": "alaa", "username": "alaa33", "password": "123", "phoneNumber": "111"}]]

### 2. Create User
* URL: /user
* Method: POST
* Headers: Content-Type: application/json
* Request Body Example: {"id": "4", "name": "Nora", "username": "Nora11", "password": "111", "phoneNumber": "333"}
* Response Code: 201 Created

---

## Getting Started

### Run the Server
node server.js

### Testing Options

#### Option 1: Postman
Set method to POST, URL to http://127.0.0.1:3000/user, choose Body -> raw -> JSON, paste your request body, and click Send.

#### Option 2: VS Code (Thunder Client Extension)
Install Thunder Client, open a New Request, set method to POST, enter the URL http://127.0.0.1:3000/user, add the JSON text below or add your own in the Body tab, and click Send.

*JSON text: {"id": "4", "name": "Nora", "username": "Nora11", "password": "111", "phoneNumber": "333"}*

#### Option 3: Terminal (PowerShell)
$body = '{"id": "4", "name": "Nora", "username": "Nora11", "password": "111", "phoneNumber": "333"}'
Invoke-WebRequest -Uri "http://127.0.0.1:3000/user" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
