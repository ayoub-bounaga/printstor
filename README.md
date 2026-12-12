# Printstor

An e-commerce storefront built with Next.js and React, designed to provide a responsive shopping experience for browsing products, exploring categories, managing a shopping cart, and submitting orders.



## Overview

Printstor is a web-based storefront featuring product discovery, category navigation, product details, shopping cart management, and a checkout interface.

The application uses a Next.js frontend with Redux Toolkit for cart state management. Product and catalog data are expected to come from an external API, while the contact form is handled through a Next.js API route using Nodemailer.

## Features

- **Product Catalog** — Browse products and explore product categories.
- **Product Details** — View product information, images, pricing, discounts, and related products.
- **Search** — Search the catalog and filter results by product type and brand.
- **Sorting** — Sort products by date, price, and discount.
- **Shopping Cart** — Add products, update quantities, remove items, and calculate totals.
- **Checkout** — Submit customer and delivery information with the selected cart items.
- **Contact Form** — Send customer messages through an email endpoint.
- **Responsive Interface** — Desktop and mobile navigation with responsive layouts.
- **Additional Pages** — About Us, Contact Us, Privacy Policy, Terms and Conditions, and Licenses.

## Technology Stack

| Category           | Technologies               |
| ------------------ | -------------------------- |
| Framework          | Next.js 14                 |
| UI Library         | React 18                   |
| Language           | JavaScript                 |
| Styling            | Tailwind CSS 3             |
| State Management   | Redux Toolkit, React Redux |
| HTTP Requests      | Axios, Fetch API           |
| UI Components      | Radix UI, Headless UI      |
| Icons              | Lucide React, React Icons  |
| Notifications      | React Hot Toast            |
| Email              | Nodemailer                 |
| Image Optimization | Next.js Image              |
| Animations         | Canvas Confetti            |
| Carousel           | React Slick                |
| Analytics          | Google Analytics           |

## Architecture

The repository contains the Next.js storefront application.

```text
printstor/
├── app/
│   ├── (groupe)/
│   │   ├── about-us/
│   │   ├── cart/
│   │   │   └── checkout/
│   │   ├── categories/
│   │   ├── contact-us/
│   │   ├── product-details/
│   │   ├── products/
│   │   └── search/
│   ├── (legal)/
│   │   ├── licenses/
│   │   ├── privacy-policy/
│   │   └── terms-and-conditions/
│   ├── api/
│   │   └── sendEmail/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── content/
│   ├── global/
│   ├── home/
│   └── ui/
├── images/
├── lib/
│   ├── features/
│   │   └── cart/
│   ├── hooks.js
│   ├── provider.js
│   ├── store.js
│   └── utils.js
├── utils/
│   └── mail.utils.js
├── next.config.mjs
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Access to the external catalog and order API
- SMTP credentials for the contact form

### Installation

Clone the repository:

```bash
git clone https://github.com/ayoub-bounaga/printstor.git
cd printstor
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root.

Configure the SMTP variables used by the email service:

```env
MAIL_HOST=
MAIL_PORT=
MAIL_USER=
MAIL_PASSWORD=

printSTAGE_NAME=
printSTAGE_MAIL=
```

Use your own SMTP configuration and keep credentials out of version control.

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Important:** The current source code uses `http://localhost:3000` for catalog and order API requests. The corresponding API service must be available at that address. Since Next.js also uses port `3000` by default, configure the services on separate ports before running the complete application.

### Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Application Routes

| Route                   | Description          |
| ----------------------- | -------------------- |
| `/`                     | Home page            |
| `/categories/[id]`      | Category details     |
| `/products/[id]`        | Products by category |
| `/product-details/[id]` | Product details      |
| `/search?query=`        | Product search       |
| `/cart`                 | Shopping cart        |
| `/cart/checkout`        | Checkout             |
| `/congratulations`      | Order confirmation   |
| `/about-us`             | About the store      |
| `/contact-us`           | Contact form         |
| `/privacy-policy`       | Privacy policy       |
| `/terms-and-conditions` | Terms and conditions |

## State Management

Redux Toolkit manages the shopping cart state.

The cart implementation supports:

- Adding products to the cart.
- Incrementing and decrementing quantities.
- Removing items.
- Calculating item totals and cart quantity.
- Persisting cart state through browser local storage.

## API Integration

The storefront currently expects an external API for catalog and order operations.

The source code references endpoints for:

- Product listing and product details.
- Category listing and category details.
- Product types and brands.
- Order submission.

The API implementation itself is not included in this repository.

The contact form uses the included Next.js API route:

```text
POST /api/sendEmail
```

Email delivery is handled using Nodemailer and SMTP configuration.

## Known Issues & Limitations

The repository is still subject to technical improvements:

- Several catalog and order API URLs are hardcoded to `localhost:3000`.
- The external API service is not included in this repository.
- Cart persistence currently accesses browser local storage inside Redux reducers, which needs a more SSR-safe implementation.
- The related-products section contains a reference to `handleAddRelatedToCart` that is not defined in the current product details component.
- The checkout flow depends on the external order API; successful order processing requires that service to be available.
- Production configuration and deployment requirements need to be completed and verified.

These items should be addressed before treating the application as production-ready.
