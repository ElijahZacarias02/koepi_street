# Koepi Street

A small **cafe storefront** built with **Laravel 12** and a **React** front end (Vite + Tailwind CSS v4). It serves a public site with Home, About, Menu, and Contact pages. The menu is driven by images under `public/images/menu/` plus optional copy and prices in `config/menu_products.php`. Contact form submissions are stored in MySQL as **`contact_messages`**.

## Stack

- **Backend:** Laravel (PHP 8.2+), JSON API for menu, POST `/contact` for the form
- **Frontend:** React 19, React Router, Vite 7
- **Styling:** Tailwind CSS v4 (`resources/css/app.css`)

## Requirements

- PHP **8.2+** with extensions Laravel needs (e.g. `openssl`, `pdo`, `mbstring`, `tokenizer`, `xml`, `ctype`, `json`, `bcmath`)
- [Composer](https://getcomposer.org/)
- [Node.js](https://nodejs.org/) (current LTS recommended) and npm

## First-time setup

From the project root:

```bash
composer install
cp .env.example .env
php artisan key:generate
```

**Database**

- **MySQL (e.g. XAMPP):** create a database (e.g. `koepi_street`), then in `.env` set `DB_CONNECTION=mysql`, `DB_DATABASE=koepi_street`, `DB_USERNAME`, `DB_PASSWORD`, and run:

    ```bash
    php artisan migrate
    ```

Run migrations (sessions, cache, jobs, users, `contact_messages`, etc.):

```bash
php artisan migrate
```

Optional sample data (includes a test user and demo contact rows if the table is empty):

```bash
php artisan db:seed
```

**Front-end assets**

```bash
npm install
npm run build
```

For local development with hot reload, use `npm run dev` (see below).

## How to run the project

### Option A: Laravel’s dev server (simplest)

Terminal 1:

```bash
php artisan serve
```

Terminal 2 (only needed if you are changing JS/CSS and want Vite HMR):

```bash
npm run dev
```

Open **http://127.0.0.1:8000** (or the URL `artisan serve` prints). With `npm run dev` running, Vite serves the React app in development mode; with only `serve`, use a prior **`npm run build`** so `public/build` exists.

### Option B: XAMPP (Apache)

Point the virtual host document root to this project’s **`public`** directory (not the repo root). Ensure `mod_rewrite` is enabled. After code changes, run **`npm run build`** (or keep **`npm run dev`** and configure Vite’s dev server URL if you use the Laravel Vite dev integration).

### Composer “all-in-one” script

```bash
composer run setup
```

This installs PHP and JS dependencies, creates `.env` if missing, generates the app key, runs migrations, and builds front-end assets.

### Full dev stack (server + queue + logs + Vite)

```bash
composer run dev
```

Uses `concurrently` to run `php artisan serve`, queue worker, Pail, and `npm run dev` together.

## Useful paths

| Area                         | Location                                                        |
| ---------------------------- | --------------------------------------------------------------- |
| React app entry              | `resources/js/main.jsx`, `resources/js/App.jsx`                 |
| Pages                        | `resources/js/pages/`                                           |
| Layout / chrome              | `resources/js/components/Layout.jsx`                            |
| Menu API                     | `GET /api/menu` → `app/Http/Controllers/Api/MenuController.php` |
| Menu images                  | `public/images/menu/drinks/`, `public/images/menu/foods/`       |
| Menu titles & prices         | `config/menu_products.php`                                      |
| Contact API                  | `POST /contact` → `app/Http/Controllers/ContactController.php`  |
| Global styles & theme tokens | `resources/css/app.css`                                         |
