---

# **Small Business Inventory Management System (SBIMS)**

## **Project Description**

The Small Business Inventory Management System (SBIMS) is a cloud-based platform designed to help small to medium businesses (SMBs) optimize their stock management, reduce overhead, and enhance real-time reporting capabilities. 

### **About the Project**

Small businesses, like **CAN-INDIA SALES**, often face challenges with inefficient and manual processes for managing inventory. This can result in errors, order delays, and a lack of real-time data for informed decision-making. 

The SBIMS is tailored to the needs of **CAN-INDIA SALES** but designed to scale for other SMBs facing similar issues. The system automates inventory tracking, streamlines order processing, and provides actionable analytics to help optimize stock levels. By minimizing reliance on manual processes, this system:
- Improves operational efficiency.
- Reduces errors and delays.
- Provides a user-friendly platform for inventory management.

---

## **Technologies Used**

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [Sequelize](https://sequelize.org/)
- [EJS (Embedded JavaScript)](https://ejs.co/)
- [Bootstrap](https://getbootstrap.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)
- [ClickUp](https://clickup.com/)

---

## **Features**

- Add, update, and remove items from the cart.
- Dynamic quantity updates without page reload.
- Secure login and authentication.
- Responsive design for mobile and desktop.
- Real-time price updates with tax calculation.
- Smooth user experience with modals and off-canvas navigation.

---

## **Installation**

### Prerequisites

Before running the project, make sure you have the following installed:

- Node.js
- npm (Node package manager)
- A local database (Postgres SQL)
  
Follow these steps to set up the project locally:

### **Step 1: Clone the Repository**

```bash
git clone https://github.com/PRG-800-ZAA-2024/milestone-5-inventory-wizards.git
```

### **Step 2: Navigate to the Project Directory**

```bash
cd milestone-5-inventory-wizards
```

### **Step 3: Install Dependencies**

```bash
npm install
```

### **Step 4: Set Up the Database**

1. Update the `.env` file with your database credentials.
2. Run database migrations and seeds (if applicable).

### **Step 5: Start the Application**

```bash
node app.js
```

### **Step 6: Access the Application**

Open your browser and navigate to:

```
http://localhost:3000
```

---
## Features

- **Admin Panel**: A comprehensive dashboard for managing products, inventory, and orders. Admins can update product details, prices, and track sales performance.
- **User Interface**: Customers can browse products, add them to their cart, edit quantities, and place orders. 
- **Product Management**: Admins can alter product details, including pricing, availability, and descriptions.
- **Cart Management**: Users can review items in their cart, update quantities, remove products, and proceed to checkout.
- **Order Tracking**: Admins can track orders placed by customers and view order details.
---

### Directory Breakdown

- **`admin/`**: Contains all files related to the admin panel, which is used by the business owner or admin to manage the products, view orders, and oversee the operations.
  - **`assets/`**: Stores images, icons, and other static resources used in the admin interface.
    - **`demo/`**: Demo content for testing and showcasing.
    - **`img/`**: Images used for the admin interface.
  - **`css/`**: Stylesheets for the admin interface.
  - **`js/`**: JavaScript files for adding interactivity to the admin panel.
  - **`routes/`**: Defines the routes used by the admin interface.
  - **`views/`**: Templates for rendering the admin pages.

- **`controllers/`**: Contains the logic for handling requests between the models and views, including product management and order processing.

- **`models/`**: Defines the data models, including products, orders, and customers, and interacts with the database.

- **`public/`**: Public-facing assets for the customer side of the application.
  - **`css/`**: Stylesheets for the user-facing interface.
  - **`images/`**: Stores images related to the products and categories.
    - **`category/`**: Images for product categories.
  - **`js/`**: JavaScript for front-end interactivity like adding to cart, updating the quantity, etc.

- **`routes/`**: Manages the HTTP request routing for both the admin and user views.

- **`uploads/`**: Stores uploaded files, such as product images and documents.

- **`views/`**: Customer-facing templates for rendering the shopping interface, product listings, and the cart management pages.

---

## Acknowledgments

- Special thanks to the development team at CAN-INDIA SALES for their input and guidance in shaping this project.
```
