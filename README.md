# ShopEasy — Mini E-Commerce Website

A beginner-friendly frontend e-commerce demo built with HTML, CSS and JavaScript. It includes a product listing, shopping cart, quantity controls, total calculation and browser storage.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in your browser.
3. Add products to the cart and try the quantity controls.

No server or package installation is required.

## Deploy with GitHub Actions and GitHub Pages
1. Create a GitHub repository named `mini-ecommerce-devops`.
2. Upload all project files and folders to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open the **Actions** tab. The workflow named **Deploy Mini E-Commerce Website** should run after your push.
6. When the workflow finishes successfully, open **Settings → Pages** to find your website URL.

Every new push to `main` triggers another deployment.

## Project structure
```text
mini-ecommerce-devops/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── style.css
├── script.js
└── README.md
```

## Learning note
This is a frontend learning demo. The cart is stored in the visitor's browser using `localStorage`. It does not include a backend, database, user accounts, real order processing or payment gateway.
