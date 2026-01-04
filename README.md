# Nexus Admin Dashboard

## Project Overview
**Nexus Admin Dashboard** is a modern, responsive, and fully-featured admin interface built with **React.js**, **Tailwind CSS**, and **JavaScript**.  
It provides a clean layout, supports **dark/light mode**, and includes reusable components for **data visualization**, **project management**, and **team productivity monitoring**.  
The dashboard is designed for easy **backend integration** and scalability.

---

## Features
- Fully responsive dashboard layout  
- Collapsible sidebar navigation  
- Topbar with search, notifications, and user profile  
- Dark/Light mode toggle  
- Stat cards to display key metrics  
- Interactive charts for project status and team productivity using **Recharts**  
- Smooth routing with **React Router DOM**  
- Easily extendable to connect with backend APIs  

---

## Tech Stack
- **Frontend:** React.js, JavaScript, Tailwind CSS  
- **Charts:** Recharts  
- **Routing:** React Router DOM  
- **State Management:** React Context API  
- **Styling & Utilities:** Tailwind CSS, clsx, tailwind-merge  

---

## Project Structure
src/
├─ components/
│ ├─ Sidebar.jsx
│ ├─ Topbar.jsx
│ ├─ StatCard.jsx
│ ├─ ChartCard.jsx
│ ├─ ThemeToggle.jsx
│ └─ ThemeProvider.jsx
├─ data/
│ └─ dashboardData.js
├─ pages/
│ ├─ Dashboard.jsx
│ └─ NotFound.jsx
├─ App.jsx
├─ main.jsx
└─ index.css



## Installation

1. **Clone the repository:**
git clone <YOUR_REPO_URL>

2. **Navigate into the directory:**
cd admin-dashboard

3. **Install dependencies:**
npm install

4.**start the development server:**
npm run dev


## Usage
Navigate the dashboard using the sidebar.  
Switch between dark and light mode using the topbar toggle.  
Stat cards and charts are dynamically populated and can be connected to a backend API for real-time data.
