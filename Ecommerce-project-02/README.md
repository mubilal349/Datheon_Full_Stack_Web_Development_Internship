<img width="1920" height="6508" alt="image" src="https://github.com/user-attachments/assets/a13415de-6a59-4c09-9e50-b1d38c90e879" />

# Admin Dashboard

<img width="1920" height="1990" alt="image" src="https://github.com/user-attachments/assets/20fd192e-785e-49dc-95fe-7b400f4a11b7" />



# NOVA MARKET 🛍️

### Discover More. Shop Smarter.

NOVA MARKET is a modern and responsive e-commerce web application designed to provide customers with a smooth and enjoyable online shopping experience. It features a clean user interface, product discovery, shopping functionality, and an admin dashboard for managing products.

---

## 🌟 About the Project

NOVA MARKET aims to make online shopping simple, accessible, and enjoyable.

The platform provides a user-friendly storefront where customers can explore products across different categories, discover featured collections, and learn more about the brand through the **Why NOVA** page.

It also includes an admin area to manage the product catalog.

## ✨ Features

### 🛒 Customer Storefront

- Modern and responsive homepage.
- Attractive hero section.
- Product listing and product discovery.
- Category-based product filtering.
- Product search functionality.
- Product details, pricing, and ratings.
- Featured product collections.
- Responsive navigation.
- Why NOVA brand information page.

### ⭐ Why NOVA Page

- Brand introduction and story.
- Mission and vision sections.
- Brand values and shopping benefits.
- Featured product carousel.
- Direct navigation to the Shop page.

### 🔐 Admin Dashboard

- Admin login interface.
- Dashboard navigation.
- Add new products.
- Edit existing products.
- Delete products.
- Search and manage product listings.

### 📱 Responsive Design

- Desktop-friendly layout.
- Tablet compatibility.
- Mobile-friendly navigation.
- Responsive product cards and sections.

## 🛠️ Technologies Used

| Technology       | Purpose                           |
| ---------------- | --------------------------------- |
| React.js         | Frontend development              |
| Vite             | Development server and build tool |
| JavaScript       | Application functionality         |
| HTML5            | Web page structure                |
| CSS3             | Styling and responsive layouts    |
| React Router DOM | Page navigation                   |
| Lucide React     | Icons                             |
| Fake Store API   | Product data                      |
| Local Storage    | Local product data persistence    |

## 📂 Project Structure

```text
NOVA-MARKET/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── admin/
│   │   ├── orders/
│   │   └── ...
│   │
│   ├── context/
│   │   └── AdminContext.jsx
│   │
│   ├── hooks/
│   │   └── useProducts.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── WhyNova.jsx
│   │   └── ...
│   │
│   ├── utils/
│   │   ├── adminProductStorage.js
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── AppRoutes.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── package-lock.json
├── index.html
└── README.md
```

_Note: This is a representative structure. Your actual folders and filenames may differ._

## ⚙️ Installation and Setup

Follow these steps to run NOVA MARKET locally.

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

Replace `YOUR_REPOSITORY_URL` with your Git repository URL.

### 2. Navigate to the Project Directory

```bash
cd NOVA-MARKET
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit:

```text
http://localhost:5173
```

## 📦 Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🔗 Product API

NOVA MARKET uses the Fake Store API to retrieve sample e-commerce product data.

API endpoint:

```text
https://fakestoreapi.com/products
```

The API provides sample product information, including:

- Product title
- Product description
- Product image
- Product price
- Product category
- Product ratings

API documentation:

https://fakestoreapi.com/

## 🎨 Brand Identity

| Element       | Value                    |
| ------------- | ------------------------ |
| Brand Name    | NOVA MARKET              |
| Primary Color | `#171717`                |
| Accent Color  | `#C69B65`                |
| Background    | `#F8F7F4`                |
| Surface       | `#FFFFFF`                |
| Typography    | Playfair Display & Inter |

## 🚀 Future Improvements

Potential future enhancements include:

- Shopping cart and checkout integration.
- Secure user authentication.
- Payment gateway integration.
- Backend API integration.
- Database integration.
- Customer order tracking.
- Wishlist functionality.
- Advanced product filtering.
- Product reviews and ratings.
- Admin analytics dashboard.

## 👨‍💻 Development

To contribute to the project:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Test the application.
5. Commit your changes.
6. Submit a pull request.

Example:

```bash
git checkout -b feature/new-feature

git add .

git commit -m "feat: add new feature"

git push origin feature/new-feature
```

## 📄 License

This project is developed for educational and portfolio purposes.

---

<p align="center">
  <strong>NOVA MARKET</strong><br/>
  Discover More. Shop Smarter.
</p>
