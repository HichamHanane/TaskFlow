<p align="center">
  <h1 align="center">Task Manager</h1>
</p>

<p align="center">
  A full-stack task management application built with Laravel and React (Inertia.js), featuring role-based access control for administrators and users.
</p>

## About The Project

This Task Manager is a robust web application designed to help teams organize and track their work. It provides a clear and intuitive interface for managing tasks, with distinct dashboards and functionalities for regular users and administrators.

### Built With

*   [Laravel](https://laravel.com/)
*   [React](https://reactjs.org/)
*   [Inertia.js](https://inertiajs.com/)
*   [Tailwind CSS](https://tailwindcss.com/)
*   [Chart.js](https://www.chartjs.org/)

## Features

### User Features
*   **User Dashboard**: A personalized dashboard showing statistics for tasks created by and assigned to the user.
*   **Task Management**: Users can create, view, edit, and delete their own tasks.
*   **Assign Tasks**: Users can assign tasks to other users in the system.
*   **Status Updates**: Easily update the status of a task (`to do`, `doing`, `done`).

### Admin Features
*   **Admin Dashboard**: An overview of the entire system, including total user count, total task count, and a chart visualizing task statuses.
*   **View All Tasks**: A comprehensive table displaying all tasks from all users.
*   **Filter Tasks**: Admins can filter the task list by status (`all`, `to do`, `doing`, `done`).
*   **User Management**: Admins can view and manage all registered users.
*   **Latest Tasks**: A list of the most recently created tasks for a quick overview.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   PHP >= 8.1
*   Composer
*   Node.js & npm
*   A database (e.g., MySQL, PostgreSQL)

### Installation

1.  **Clone the repository**
    ```sh
    git clone https://github.com/your_username/taskManager.git
    cd taskManager
    ```

2.  **Install PHP dependencies**
    ```sh
    composer install
    ```

3.  **Install NPM dependencies**
    ```sh
    npm install
    ```

4.  **Set up your environment file**
    *   Copy the `.env.example` file to `.env`.
        ```sh
        cp .env.example .env
        ```
    *   Update the `DB_*` variables in your `.env` file with your database credentials.

5.  **Generate an application key**
    ```sh
    php artisan key:generate
    ```

6.  **Run database migrations and seed the database**
    *   The seeder will create user roles (`admin`, `user`) and some sample users/tasks.
    ```sh
    php artisan migrate --seed
    ```

7.  **Compile frontend assets**
    ```sh
    npm run dev
    ```

8.  **Start the development server**
    ```sh
    php artisan serve
    ```

You can now access the application at `http://127.0.0.1:8000`.

### Default Login Credentials

The database seeder creates the following users:
*   **Admin**:
    *   Email: `admin@example.com`
    *   Password: `password`
*   **User**:
    *   Email: `user@example.com`
    *   Password: `password`

## License

Distributed under the MIT License. See `LICENSE` for more information.

