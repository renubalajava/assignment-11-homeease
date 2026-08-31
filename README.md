# HomeEase – Smart Appliances Website

HomeEase is a modern and responsive React JS website built with React and Vite.

The application provides a professional smart-appliance themed interface with multiple pages and dynamic user information fetched from an external API.

## Features

🏠 Modern HomeEase home page

ℹ️ About page with company information

👥 Users directory

🔎 Dynamic user data fetched from JSONPlaceholder API

🔗 User details using dynamic route based on user ID

🧭 React Router navigation

⏳ Loading state while fetching users

⚠️ Error handling for failed API requests

❌ 404 Page Not Found handling

📱 Responsive design for desktop, tablet, and mobile

🎨 Professional HomeEase UI design

✨ Active navigation link highlighting

## Pages

### Home

The Home page introduces the HomeEase brand and provides information about smart appliances and better living.

Route:

/
 
### About

The About page explains the HomeEase concept, values, and purpose.

Route:

/about

### Users

The Users page displays users fetched from the JSONPlaceholder API.

Route:

/users

Each user card displays:

- User ID
- Name
- Email
- City
- View Details button

### User Details

The User Details page displays complete information about an individual user.

The page uses a dynamic route based on the user ID.

Example:

/users/1

/user/2

/users/3

The user ID is read using React Router's `useParams()`.

## API Used

The application uses the JSONPlaceholder REST API.

Users endpoint:

https://jsonplaceholder.typicode.com/users

The application fetches user information using the JavaScript `fetch()` API.

## React Concepts Used

The project uses common React concepts including:

- Functional components
- JSX
- useState
- useEffect
- Props
- Event handling
- Conditional rendering
- List rendering
- map()
- async/await
- fetch()
- Error handling
- React Router
- Dynamic routing
- useParams()
- NavLink

## Main Components

### Navbar

Handles the main navigation of the HomeEase application.

Navigation links:

- Home
- About
- Users

The Navbar uses `NavLink` to highlight the currently active page.

### Users

Fetches user data from the JSONPlaceholder API and displays users in a responsive card grid.

### UserDetails

Displays detailed information about a selected user based on the dynamic URL ID.

## Project Structure

homeease/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Users.jsx
│   │   └── UserDetails.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
└── README.md

## Technologies Used

- React JS
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- REST API

## Installation

Clone the repository and install the required dependencies:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd homeease
npm install