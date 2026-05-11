# Chhappan Bhog Backend

This project now has a Node.js + Express.js backend.

## Run

```bash
npm install
npm start
```

Then open:

```text
http://localhost:3000
```

## API

```text
GET  /api/health
GET  /api/products
GET  /api/products/:id
GET  /api/categories
POST /api/orders
GET  /api/orders
POST /api/contact
```

## Simple Database

Data is stored in:

```text
data/database.json
```

It contains products, order requests, and contact inquiries. This is good for starting development. Later it can be moved to MongoDB, MySQL, PostgreSQL, or SQLite.
