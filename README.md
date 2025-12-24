# Student Catalog

A React Single Page Application (SPA) for browsing student profiles.

## Features

- **Glassmorphism UI**: Premium macOS-style aesthetic with frosted glass effects.
- **Dark Mode**: Toggle between Light and Dark themes (persists per session).
- **Catalog View**: Displays a grid of student cards (10 items initially).
- **Pagination**: "See more" button loads 10 additional students (total 20).
- **Detail View**: Full information view for each student.
- **Responsive Design**: Built with Bootstrap for mobile-friendly layout.
- **Routing**: `react-router-dom` handles navigation between list and detail views.

## Project Structure

- `src/data/students.js`: Contains the statically defined student data.
- `src/components/StudentList.jsx`: The main catalog page with "See more" functionality.
- `src/components/StudentCard.jsx`: Reusable card component for displaying student summary.
- `src/components/StudentDetail.jsx`: Route-based detail view for a specific student.

## Technology Stack

- React JS (Vite)
- Bootstrap 5
- React Router DOM 6+

## How to Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start the Application**:
    ```bash
    npm start
    ```
    This will launch the development server (configured to use Vite).

## Functionality Details

- **Navigation**:
    - Clicking "View details" or the student card navigates to `/students/:id`.
    - Clicking "Back to list" in the detail view returns to `/`.
- **Images**:
    - The application looks for images in `public/images/students/`.
    - If an image is missing, a placeholder will be displayed automatically.
