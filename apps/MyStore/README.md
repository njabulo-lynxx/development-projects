# My Store

**My Store** is a final-year school project completed as part of my final examination for the Systems Development programme.

The project is a PHP and MySQL-based store application. It was created as an academic exercise to practise building a database-driven web application and applying CRUD (Create, Read, Update, and Delete) operations.

## Features

- Browse products and view individual product details.
- Display recently added products.
- Manage products through create, view, update, and delete operations.
- Add products to a shopping cart.
- Update item quantities and remove items from the cart.
- View a checkout summary with item quantities and calculated totals.
- Display prices using South African currency formatting.
- Upload and display product images.

The shopping cart uses PHP sessions to keep track of items while a user browses the store. The checkout flow demonstrates a purchase confirmation and clears the cart; it does not integrate with a real payment gateway.

## Technologies

- **PHP** – server-side application logic.
- **MySQL** – relational database used to store product information.
- **PDO** – PHP database access.
- **HTML** – page structure and forms.
- **CSS** – page styling.
- **PHP sessions** – shopping cart state.
- **PHP Intl / NumberFormatter** – currency formatting.

## Project Structure

- `functions/` – supporting application functions.
- `storescripts/` – database connection and store-related scripts.
- `style/` – stylesheet files.
- PHP files in the project root – store pages and application functionality.

## Running the Project

This project requires a local PHP and MySQL-compatible environment, such as XAMPP.

1. Place the project folder inside your local web server's document root (for example, `htdocs` in XAMPP).
2. Start Apache and MySQL/MariaDB.
3. Create the database and tables expected by the application.
4. Configure the database connection for your local environment.
5. Open the project through your local server in a browser.

The original database export is not currently available, so the database structure needs to be reconstructed before the application can run fully. The database connection settings also need to be configured for the local environment.

## Academic Context

This application was developed as a school assignment and final examination project. It represents practical coursework in PHP, database integration, and CRUD-based application development. It is preserved here as an academic project and learning reference.
