# Frontend CRUD Application with JSON Server

## Description

This is a simple frontend CRUD (Create, Read, Update, Delete) application built using HTML, CSS, and JavaScript. It connects to a backend powered by JSON Server to store user data (name and email).

## Features

* Add new users with name and email
* Edit existing users
* Delete users
* Data is saved in `db.json` via JSON Server

## Technologies Used

* HTML, CSS, JavaScript
* JSON Server (Node.js package)
* JSON for data storage

## How to Run

1. Install Node.js and JSON Server globally:

   ```
   npm install -g json-server
   ```
2. Open terminal/PowerShell in this folder.
3. Start JSON Server:

   ```
   json-server --watch db.json --port 3000
   ```
4. Open `index.html` in a web browser.

