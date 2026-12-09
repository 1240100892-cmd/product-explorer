# Product Explorer

A React-based Product Explorer application that allows users to browse products, search by name, filter by category, view product details, and manage a shopping cart.

## Features

- Fetch products from DummyJSON API.
- Display products with images, names, categories, and prices.
- Search products with 500ms debounce.
- Filter products by category.
- View individual product details.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Calculate total cart price.
- Display total cart item count in the Navbar.
- Save cart data in Local Storage.
- Loading and error handling.

## Technologies Used

- React.js
- JavaScript
- Tailwind CSS
- React Router DOM
- Context API
- useReducer
- Custom React Hooks
- DummyJSON API
- Vite

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/1240100892-cmd/product-explorer.git
```

2. Open the project folder:

```bash
cd product-explorer
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown in your terminal.

## Project Structure

```text
src/
├── components/
│   └── Navbar.jsx
├── context/
│   └── CartContext.jsx
├── hooks/
│   └── useDebounce.js
├── pages/
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   └── Cart.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## API

Product data is fetched from:

https://dummyjson.com/products

## Repository

https://github.com/1240100892-cmd/product-explorer

## Author

Software Engineering Student Abdul_Kareem
## Screenshots

### 1. Products Page
![Products Page](screenshots/products.png)

### 2. Search and Category Filter
![Search and Filter](screenshots/search-filter.png)

### 3. Product Details
![Product Details](screenshots/product-details.png)

### 4. Shopping Cart
![Shopping Cart](screenshots/shopping-cart.png)

### 5. Cart Persistence
![Cart Persistence](screenshots/cart-persistence.png)