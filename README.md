# Amazon Clone — E-commerce Front-End

A front-end e-commerce website inspired by the shopping experience of Amazon. The project demonstrates common online shopping flows, including product browsing, cart management, checkout, order history and delivery tracking.

> This is an independent educational project and is not affiliated with or endorsed by Amazon.

## Features
- Product listing with product images and ratings
- Search interface and product browsing
- Add products to the shopping cart
- Update cart quantities and remove items
- Checkout page with order summary
- Order history page
- Delivery tracking interface
- Reusable JavaScript modules for cart, orders, delivery options and currency formatting
- Jasmine test pages for selected cart, money and checkout functionality

## Technology
- HTML5
- CSS3
- JavaScript
- Jasmine for browser-based tests

## Pages
| File | Purpose |
|---|---|
| `index.html` | Browse products |
| `checkout.html` | Review cart and checkout |
| `orders.html` | View previous orders |
| `tracking.html` | View delivery tracking |

## Project Structure
```text
Amazon-clone/
├── index.html
├── checkout.html
├── orders.html
├── tracking.html
├── data/
├── scripts/
├── styles/
├── images/
├── tests/
└── README.md
```

## Run Locally
No `npm install` step is required for the current project.

```bash
git clone https://github.com/Madhanakant/Amazon-clone.git
cd Amazon-clone
```

Open the folder with VS Code and use the Live Server extension, or start a static server:

```bash
npx serve .
```

Open the local URL shown in the terminal and visit `index.html`. Running through a local server is recommended for consistent browser behaviour.

## Tests
The `tests/` directory contains Jasmine test files and HTML test runners. Start the local server and open the relevant test HTML page in your browser.

## Scope and Limitations
This project is a learning-focused front-end implementation. It does not provide a production backend or process real payments. Cart and order behaviour is implemented for demonstration in the browser.

## Future Improvements
- Integrate a backend API and persistent database
- Add user authentication
- Add secure payment gateway integration
- Improve accessibility and responsive behaviour
- Expand automated test coverage

---
Created by **Madhanakant**.
