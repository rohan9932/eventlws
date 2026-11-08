# EventLWS — Tech Event & Workshop Management Platform

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3.6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3.5-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5.107.1-FF4154?logo=react-query&logoColor=white)](https://tanstack.com/query/latest)
[![React Router](https://img.shields.io/badge/React_Router-v7.18.5-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.19.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite3](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![JWT](https://img.shields.io/badge/JWT-Secure_Auth-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A production-grade, developer-centric tech event, conference, and workshop management platform built with **React 19**, **Vite**, **Tailwind CSS v4**, and **TanStack Query v5**, backed by an **Express.js + SQLite3** REST API.

EventLWS provides an end-to-end event discovery, seat reservation, and hosting ecosystem styled with a modern dark-neon developer aesthetic (`#0e0f17` dark background with `#d4f831` lime and `#7c5cfc` purple accents). It supports complete role-based journeys for **Attendees** and **Organizers**, featuring instant keyboard-driven search modals (`Cmd+K` / `Ctrl+K`), real-time seat tracking with mock card payment, keynote speaker roster builders, attendee roster analytics, interactive review threads, and multipart image uploads.

---

## 📌 Table of Contents

1. [✨ Key Features](#-key-features)
   - [Role-Based Authentication & Navigation](#1-role-based-authentication--navigation)
   - [Interactive Search Modal (React Portals & Keyboard Shortcuts)](#2-interactive-search-modal-react-portals--keyboard-shortcuts)
   - [Event Discovery, Filters & View Modes](#3-event-discovery-filters--view-modes)
   - [Event Details & Dynamic Roster](#4-event-details--dynamic-roster)
   - [Seat Reservation Engine & Mock Stripe Payment](#5-seat-reservation-engine--mock-stripe-payment)
   - [Community Comments & Reviews](#6-community-comments--reviews)
   - [Attendee Dashboard & Digital Passes](#7-attendee-dashboard--digital-passes)
   - [Organizer Dashboard & Event Lifecycle](#8-organizer-dashboard--event-lifecycle)
   - [Security & Password Strength Meter](#9-security--password-strength-meter)
   - [Multipart Media Uploads](#10-multipart-media-uploads)
   - [Resilient Offline Fallback](#11-resilient-offline-fallback)
2. [🛠️ Tech Stack](#️-tech-stack)
3. [🏗️ Project Architecture](#️-project-architecture)
   - [System Architecture Diagram](#system-architecture-diagram)
   - [Client Component & State Flow](#client-component--state-flow)
   - [Folder & Directory Structure](#folder--directory-structure)
4. [🌐 Context & Providers](#-context--providers)
   - [AuthContext & AuthProvider](#authcontext--authprovider)
   - [QueryProvider (TanStack Query v5)](#queryprovider-tanstack-query-v5)
5. [🪝 Custom Hooks Reference](#-custom-hooks-reference)
6. [🧩 Component Hierarchy](#-component-hierarchy)
7. [🚦 Routing & Access Control](#-routing--access-control)
8. [🔌 Backend Integration & REST API](#-backend-integration--rest-api)
   - [Axios HTTP Client & Interceptors](#axios-http-client--interceptors)
   - [Database Schema (SQLite3)](#database-schema-sqlite3)
   - [Comprehensive API Endpoint Reference](#comprehensive-api-endpoint-reference)
9. [🚀 Getting Started & Setup](#-getting-started--setup)
   - [Prerequisites](#prerequisites)
   - [1. Backend Setup](#1-backend-setup)
   - [2. Frontend Setup](#2-frontend-setup)
   - [3. Pre-Configured Test Accounts](#3-pre-configured-test-accounts)
10. [🧪 Postman Collection & Testing](#-postman-collection--testing)
11. [📄 License & Authors](#-license--authors)

---

## ✨ Key Features

### 1. Role-Based Authentication & Navigation
- **Dual User Personas**: Native support for **Attendees** and **Organizers** with distinct registration paths and tailored capabilities.
- **Dynamic Header & Navigation**:
  - **Guest**: Home, Browse Events, Host An Event, Live Search (`Cmd+K`), Sign In, Join Free.
  - **Attendee**: Home, Browse Events, My Bookings, Saved Events, Live Search, Profile Dropdown, Logout.
  - **Organizer**: Home, Dashboard, Manage Events, + Create Event, Live Search, Profile Dropdown, Logout.
- **JWT Authentication Lifecycle**: Dual-token architecture with short-lived **Access Tokens** and long-lived **Refresh Tokens**. Seamless automatic refresh in background via Axios interceptors.
- **Guarded Routes**: Declarative `<ProtectedRoute allowedRoles={...}>` wrapper preventing unauthorized route access with automatic redirects to `/login`.

### 2. Interactive Search Modal (React Portals & Keyboard Shortcuts)
- **Universal Shortcut (`Cmd+K` / `Ctrl+K`)**: Opens instantly from anywhere across the application via global keyboard event listeners.
- **React Portal Mounting (`createPortal`)**: Rendered directly into `document.body` via the lightweight `usePortal` hook, completely isolated from container z-index constraints.
- **Multi-Vector Live Filtering**: Typeahead title search combined with one-click category pills (`Web Development`, `AI & Machine Learning`, `DevOps & Cloud`, etc.) and instant keyboard navigation (`Esc` to close).

### 3. Event Discovery, Filters & View Modes
- **Category & Venue Filtering**: Consistent category list and 11 predefined physical/virtual venue options across Bangladesh and online webinars.
- **Multi-Criteria Sorting**: Sort by "Date: Upcoming First", "Date: Latest First", or "Most Popular (Booked Seats)".
- **Grid vs. List View Toggle**: Seamlessly switch between rich visual event cards and streamlined horizontal list items.
- **Server & Client Pagination**: Responsive pagination control with page-number buttons, previous/next steps, and total results calculation.
- **Bookmark / Save Workshops**: 1-click event saving with instantaneous UI toggling and sync to the backend.

### 4. Event Details & Dynamic Roster
- **Rich Event Presentation**: Hero banners, event dates, formatted start/end times, category pills, venue address, pricing chips, and remaining seat counters.
- **Show More / Show Less Toggle**: Intelligent clamp for descriptions exceeding 150 words with smooth expansion.
- **Dynamic Keynote Speaker Roster**: Displays speaker headshots, names, roles, company affiliations, and clickable social profiles (GitHub, LinkedIn, Twitter/X).
- **Public Organizer Modal & Profile**: Click any organizer's badge or name to open a slide-in modal or full profile page featuring their bio, verified badge, aggregate hosted events, and registered attendee statistics.
- **Share to Clipboard**: One-click URL copying with real-time toast feedback.

### 5. Seat Reservation Engine & Mock Stripe Payment
- **Visual Capacity Indicator**: Real-time progress bar computing booked seats vs. maximum venue capacity (`(registered / total) * 100%`).
- **Interactive Booking Modal**: Realistic card checkout modal collecting Cardholder Name, 16-digit Card Number, MM/YY Expiration, and CVC security code with format masks.
- **Sold Out Handling**: Automatic lock when an event reaches 100% capacity; disables registration and flags the event badge.
- **Instant Cancellation**: Registered attendees can cancel existing reservations with 1-click, automatically replenishing available seat capacity and invalidating query caches.

### 6. Community Comments & Reviews
- **Real-Time Comment Stream**: Chronological feed displaying user avatars, full names, timestamps, and review content.
- **Granular Ownership Control**: Authenticated users can post comments; users can only delete comments created by their own account.
- **Cache Invalidation**: TanStack Query automatically refetches the active event query upon posting or deleting a comment without full page reloads.

### 7. Attendee Dashboard & Digital Passes
- **Summary Metrics**: Quick-glance cards showing Total Registered Events, Saved Workshops, and Total Investment ($).
- **Tabbed Interface**:
  - **Booked Events**: Displays confirmed tickets with unique ticket reference IDs (e.g., `TKT-8849-01`), payment amounts, dates, and cancel reservation triggers.
  - **Saved Events**: Instant overview of bookmarked workshops with direct links to reserve seats.
- **Digital Pass Preview**: Styled visual event ticket card featuring barcode motifs, date stamps, and quick navigation.

### 8. Organizer Dashboard & Event Lifecycle
- **Real-Time Analytics Metrics**: Live counters for **Total Events Hosted**, **Total Registered Attendees**, and **Total Revenue ($)** computed across all hosted events.
- **Event Management Table / Cards**:
  - Filter hosted events by Status (**All**, **Published**, **Draft**).
  - Quick status switch: Toggle event between Draft and Published in real-time.
  - Interactive Action Menu: Edit Event, View Registered Attendees, Toggle Status, Delete Event.
- **Event Creation & Edit Suite**:
  - Form validation with reactive input states.
  - Custom file dropzone for event banners with instant image previews.
  - **Dynamic Speaker Builder**: Add, edit, or remove multiple keynote speakers on the fly with name, role, company, bio, avatar upload, and social links.
- **Attendee Roster Inspection**:
  - Dedicated attendee inspection page (`/organizer/events/:id/attendees`).
  - Search attendees by name or email.
  - Tabular roster displaying Attendee Name, Email, Ticket Number, Registration Date, Payment Status, and quick CSV/print export triggers.

### 9. Security & Password Strength Meter
- **4-Tier Entropy Meter**: Evaluates length, lowercase, uppercase, numbers, and special symbols into 4 colored segments:
  - 🟥 **Very Weak**
  - 🟧 **Somewhat Good / Fair**
  - 🟨 **Medium / Good**
  - 🟩 **Strong**
- **Profile Security**: Update display name, bio, website, avatar, and execute secure password migrations with current password validation.

### 10. Multipart Media Uploads
- Dedicated Multer storage pipeline for:
  - User Avatars (`/api/upload/profile`)
  - Event Banner Covers (`/api/upload/event`)
  - Keynote Speaker Headshots (`/api/upload/speaker`)
- Serves static media assets via `/uploads/` directly from the Express backend.

### 11. Resilient Offline Fallback
- Both the **AuthProvider** and **Custom Hooks** (`useEvents`, `useEventDetails`, `useOrganizerDashboard`, `useBookmarks`, `useRegistrations`) contain fallback handlers populated from `STATIC_MOCK_EVENTS`. If the backend server is temporarily paused during offline demonstration, the frontend seamlessly transitions to in-memory state without crashing.

---

## 🛠️ Tech Stack

### Frontend Core
| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **React** | `^19.3.1` | Declarative component UI library leveraging the React 19 compiler |
| **Vite** | `^8.3.6` | Next-generation frontend build tool and high-speed HMR development server |
| **React Router** | `^7.18.5` | Declarative client-side routing, route guarding, and URL parameter handling |
| **TanStack Query** | `^5.107.1` | Server state management, smart caching, background invalidation, and optimistic mutations |
| **Tailwind CSS** | `^4.3.5` | Modern utility-first CSS framework with native CSS variables and Vite integration |
| **Axios** | `^1.21.0` | Promise-based HTTP client with request/response interceptors and JWT token renewal |
| **React Hook Form** | `^7.91.0` | Performant form state management and input validations |
| **React Toastify** | `^11.2.0` | Dark-themed toast notifications for immediate user action feedback |

### Backend & Database
| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Node.js** | `>= 18.0` | JavaScript runtime engine |
| **Express.js** | `^4.19.2` | Fast, unopinionated REST API web framework |
| **SQLite3** | `^6.0.1` | Zero-configuration, serverless, relational SQL database engine (`eventlws.db`) |
| **jsonwebtoken** | `^9.0.2` | Cryptographic JWT signing and verification for session management |
| **bcryptjs** | `^2.4.3` | Salted cryptographic password hashing |
| **multer** | `^2.4.0` | Node.js middleware for handling `multipart/form-data` file uploads |
| **cors** | `^2.8.5` | Cross-Origin Resource Sharing configuration |
| **dotenv** | `^16.4.5` | Environment variable isolation |

---

## 🏗️ Project Architecture

### System Architecture Diagram

```mermaid
flowchart TD
    subgraph Browser ["Client Layer (React 19 + Vite)"]
        UI["React Component Tree<br/>(Tailwind CSS v4)"]
        Router["React Router v7<br/>(Declarative Routing & ProtectedRoute)"]
        Contexts["Context & Provider Layer<br/>(AuthContext, QueryClientProvider)"]
        Hooks["Custom Hooks Layer<br/>(useAuth, useEvents, useRegistrations, etc.)"]
        AxiosClient["Axios HTTP Instance<br/>(Auth Interceptors & Token Refresher)"]
        Portal["React Portal<br/>(Cmd+K Search Modal)"]
    end

    subgraph Network ["HTTP / REST Network Boundary"]
        REQ["Bearer Token / JSON / FormData"]
        RES["JSON Data / HTTP 401 Intercept"]
    end

    subgraph Server ["Backend Layer (Express.js REST API :5001)"]
        ExpressApp["Express Application Router"]
        AuthMiddleware["JWT Verification & RBAC Middleware"]
        UploadMiddleware["Multer Storage Pipeline (/uploads)"]
        Controllers["Route Handlers<br/>(Auth, Events, Bookmarks, Comments, Dashboard)"]
    end

    subgraph Storage ["Persistent Data Layer"]
        DB[(SQLite3 Database<br/>eventlws.db)]
        StaticFiles[Static Uploads Folder<br/>/uploads/events, /uploads/profiles]
    end

    UI --> Router
    Router --> Contexts
    Contexts --> Hooks
    Hooks --> AxiosClient
    UI -.-> Portal
    AxiosClient -->|REST Requests| REQ
    REQ --> ExpressApp
    ExpressApp --> AuthMiddleware
    ExpressApp --> UploadMiddleware
    AuthMiddleware --> Controllers
    UploadMiddleware --> Controllers
    Controllers -->|SQL Queries| DB
    Controllers -->|Write Files| StaticFiles
    Controllers -->|JSON Response| RES
    RES --> AxiosClient
```

---

### Client Component & State Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Attendee / Organizer
    participant Navbar as Navbar (Role-Aware)
    participant SearchModal as Search Modal (usePortal)
    participant Page as Active Page Component
    participant Hook as Custom Hook (TanStack Query)
    participant API as Axios Instance (api.js)
    participant Backend as Express REST Server

    User->>Navbar: Press Cmd+K or Click Search
    Navbar->>SearchModal: Mount to document.body via Portal
    User->>SearchModal: Types keyword & selects category
    SearchModal->>Hook: useEvents({ search, category })
    Hook->>API: GET /api/events?search=...&category=...
    API->>Backend: Request with Bearer Token
    Backend-->>API: 200 OK + Paginated Events
    API-->>Hook: Resolve Cache
    Hook-->>SearchModal: Render matching event list

    User->>Page: Clicks "Book Seat & Pay"
    Page->>Hook: useRegisterEvent().mutate({ eventId, paymentDetails })
    Hook->>API: POST /api/events/:id/register
    API->>Backend: Process Mock Transaction & Decrement Seats
    Backend-->>API: 201 Created (Ticket Issued)
    API-->>Hook: Success Response
    Hook->>Page: Invalidate ['events'], ['event', id], ['user-registrations']
    Hook-->>User: Display Success Toast & Render Confirmed Pass
```

---

### Folder & Directory Structure

```
Assignment 5/
├── README.md                            # Comprehensive Platform Documentation
├── api/                                 # Express.js + SQLite3 Backend REST API
│   ├── .env                             # Environment Variables (PORT, JWT Secrets)
│   ├── .env.example                     # Environment Template
│   ├── .gitignore
│   ├── db.js                            # SQLite Database Connection & Table Initializer
│   ├── eventlws.db                      # SQLite Persistent Database
│   ├── package.json                     # Backend Dependencies & Scripts
│   ├── package-lock.json
│   ├── POSTMAN_API_DOCUMENTATION.md     # Detailed Endpoint Documentation
│   ├── Event_LWS_API.postman_collection.json # Ready-to-Import Postman Collection v2.1
│   ├── README.md                        # Backend Developer Quickstart
│   ├── seed.js                          # Database Seeding Script (Users, Events, Speakers)
│   ├── server.js                        # Express Server Entrypoint, Routes & Middleware
│   └── public/
│       └── uploads/                     # Uploaded Avatars, Banners & Speaker Photos
├── dist/                                # Reference HTML/CSS Template Assets (LWS)
├── docs/                                # Project Specifications & Requirements
│   ├── INTENT.md                        # Project Guidelines & Code Integrity Rules
│   ├── REQUIREMENTS.md                  # Functional Requirements Breakdown
│   ├── spec.md                          # Non-Technical Product Specification
│   ├── technical-spec.md                # Technical Architecture & Implementation Spec
│   └── task.md                          # Feature Checklist & Execution Log
└── frontend/                            # React 19 + Vite + Tailwind CSS Application
    ├── index.html                       # HTML Entrypoint
    ├── vite.config.js                   # Vite Configuration with Tailwind v4 & React Compiler
    ├── eslint.config.js                 # ESLint Configuration
    ├── package.json                     # Frontend Dependencies & Scripts
    ├── package-lock.json
    └── src/
        ├── main.jsx                     # Application Root Mounting
        ├── App.jsx                      # Declarative Routes, Layout & Toast Container
        ├── index.css                    # Tailwind CSS Directives & Global Styles
        ├── assets/                      # Static Graphic Assets & Badges
        ├── context/
        │   └── AuthContext.js           # React Auth Context Definition
        ├── provider/
        │   ├── AuthProvider.jsx         # Session State, Tokens & Login/Logout Logic
        │   └── QueryProvider.jsx        # TanStack QueryClient Provider Configuration
        ├── utils/
        │   ├── api.js                   # Axios Instance, Interceptors & Token Handlers
        │   ├── constants.js             # API URLs, Categories, Venues & Mock Data
        │   ├── formatters.js            # Date, Currency, Time & Ticket Formatters
        │   ├── passwordStrength.js      # Password Entropy & Strength Calculations
        │   └── upload.js                # Multipart File Upload Helper Functions
        ├── hooks/                       # Custom Reusable React Hooks
        │   ├── useAuth.js               # Access AuthContext Consumer
        │   ├── useEvents.js             # Paginated Event Querying & Filtering
        │   ├── useEventDetails.js       # Single Event Fetcher
        │   ├── useRegistrations.js      # Bookings, Seat Registration & Cancellation
        │   ├── useBookmarks.js          # Workshop Bookmarking & Unbookmarking
        │   ├── useComments.js           # Comment Posting & Deletion
        │   ├── useOrganizerDashboard.js # Host Analytics, CRUD & Attendee Roster
        │   ├── useProfile.js            # Profile Details & Password Migration
        │   └── usePortal.js             # Safe Document Body Portal Hook
        ├── components/
        │   ├── common/                  # Shared Global Components
        │   │   ├── Navbar.jsx           # Dynamic Role-Based Navigation Header
        │   │   ├── Footer.jsx           # Platform Footer with Quick Links
        │   │   ├── ProtectedRoute.jsx   # Role-Based Route Protection Guard
        │   │   ├── SearchModal.jsx      # Cmd+K Interactive Search Modal (usePortal)
        │   │   ├── OrganizerModal.jsx   # Slide-in Organizer Profile Modal
        │   │   ├── LoadingSpinner.jsx   # Async Skeleton & Loading Indicators
        │   │   └── ErrorFallback.jsx    # Graceful Error Boundary Fallback State
        │   ├── home/                    # Landing & Discovery Page Components
        │   │   ├── HeroSection.jsx      # Interactive Hero with Quick CTAs
        │   │   ├── FilterToolbar.jsx    # Category Pills, Venue Dropdown, View Toggle
        │   │   ├── EventGrid.jsx        # Responsive Event Grid / List Container
        │   │   ├── EventCard.jsx        # Individual Event Card with Progress Bar
        │   │   ├── DigitalPassPreview.jsx # Compact Ticket Pass View
        │   │   └── Pagination.jsx       # Numbered Pagination Control
        │   ├── event-details/           # Single Event Page Components
        │   │   ├── EventHeader.jsx      # Breadcrumb, Title, Category & Price
        │   │   ├── EventBanner.jsx      # Cover Banner with Bookmark Overlay
        │   │   ├── EventDescription.jsx # Description with 150-Word Expand Clamp
        │   │   ├── SpeakerRoster.jsx    # Keynote Speaker Grid
        │   │   ├── SpeakerCard.jsx      # Individual Speaker Bio & Socials
        │   │   ├── SeatReservationWidget.jsx # Sticky Booking Summary & Seats Bar
        │   │   ├── BookingModal.jsx     # Mock Stripe Checkout Form Modal
        │   │   ├── CommentList.jsx      # Real-Time Comment Feed
        │   │   └── CommentForm.jsx      # Input Form for New Reviews
        │   ├── attendee-dashboard/      # Attendee Portal Components
        │   │   ├── AttendeeProfileBanner.jsx # Header with Attendee Avatar & Bio
        │   │   ├── AttendeeMetrics.jsx  # Total Registered, Saved & Invested Cards
        │   │   ├── BookedEventsTab.jsx  # Registered Tickets Listing
        │   │   ├── BookedEventCard.jsx  # Ticket Card with Reference ID & Cancel CTA
        │   │   └── SavedEventsTab.jsx   # Bookmarked Workshops List
        │   ├── organizer-dashboard/     # Organizer Portal Components
        │   │   ├── OrganizerMetrics.jsx # Live Revenue, Total Attendees & Events Cards
        │   │   └── HostedEventsOverview.jsx # Manage Events Quick Overview
        │   ├── manage-events/           # Organizer Event Management Table
        │   │   ├── ManageEventsToolbar.jsx # Search & Draft/Published Filter
        │   │   ├── ManageEventCard.jsx  # Event Row/Card with Status Switch & Actions
        │   │   └── DeleteConfirmationModal.jsx # Destructive Action Confirmation
        │   ├── create-event/            # Event Creation & Editing Forms
        │   │   ├── EventForm.jsx        # Core Event Information Inputs
        │   │   ├── BannerUploadSection.jsx # Image Drag-and-Drop Dropzone
        │   │   ├── SpeakersBuilder.jsx  # Dynamic Speaker List Manager
        │   │   └── SpeakerFormRow.jsx   # Individual Speaker Form Row
        │   ├── attendees-roster/        # Event Attendee Roster
        │   │   ├── AttendeesHeader.jsx  # Event Title & Export Roster Buttons
        │   │   ├── AttendeesSearchBar.jsx # Filter Attendees by Keyword
        │   │   ├── AttendeesTable.jsx   # Data Table for Registered Attendees
        │   │   └── AttendeeTableRow.jsx # Individual Attendee Row
        │   └── profile/                 # Account & Security Settings
        │       ├── ProfileInfoForm.jsx  # Name, Bio, Website & Avatar Upload
        │       ├── PasswordChangeForm.jsx # Current & New Password Verification
        │       └── PasswordStrengthBar.jsx # 4-Color Entropy Strength Indicator
        └── pages/                       # Top-Level Page Views
            ├── HomePage.jsx             # Public Landing Page & Event Discovery
            ├── LoginPage.jsx            # Sign In with Role Redirect
            ├── RegisterAttendeePage.jsx # Attendee Account Creation
            ├── RegisterOrganizerPage.jsx# Organizer Account Creation
            ├── EventDetailsPage.jsx     # Single Event Details & Reservation
            ├── AttendeeDashboardPage.jsx# Attendee My Bookings & Saved Workshops
            ├── OrganizerDashboardPage.jsx# Host Analytics & Events Overview
            ├── ManageEventsPage.jsx     # Host Events Management List
            ├── CreateEventPage.jsx      # New Event & Speaker Publishing
            ├── EditEventPage.jsx        # Modify Existing Event & Speakers
            ├── EventAttendeesPage.jsx   # Event Attendee Inspection Table
            ├── EditProfilePage.jsx      # Account Settings & Password Change
            ├── OrganizerProfilePage.jsx # Public Organizer Showcase View
            └── NotFoundPage.jsx         # 404 Error View
```

---

## 🌐 Context & Providers

### AuthContext & AuthProvider
The authentication system is managed via [AuthContext.js](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/context/AuthContext.js) and [AuthProvider.jsx](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/provider/AuthProvider.jsx).

- **State Managed**:
  - `user`: Holds the authenticated user object (`id`, `name`, `email`, `role`, `avatar`, `bio`, `website`).
  - `accessToken`: Current short-lived JWT token used for Bearer Authorization headers.
  - `refreshToken`: Secure token used for background session renewal.
  - `isLoading`: Initial auth bootstrapping state.
- **Exposed API**:
  ```javascript
  const {
    user,
    accessToken,
    refreshToken,
    login,               // (email, password) => Promise<res>
    registerAttendee,    // (name, email, password) => Promise<res>
    registerOrganizer,   // (name, email, password, website) => Promise<res>
    logout,              // () => void (clears tokens and state)
    updateUser,          // (updatedFields) => void
  } = useAuth();
  ```
- **Token Synchronization**: Synchronizes tokens with [api.js](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/utils/api.js) via `setAuthTokens(access, refresh)` and `clearAuthTokens()`.
- **Offline Reliability**: Includes automatic in-memory fallback for demo accounts (`attendee@eventlws.com` and `organizer@eventlws.com`) when the local backend server is not running.

### QueryProvider (TanStack Query v5)
Configured in [QueryProvider.jsx](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/provider/QueryProvider.jsx):
```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 minutes cache validity
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```
Provides centralized asynchronous state caching, query invalidation, and deduplication across all custom hooks.

---

## 🪝 Custom Hooks Reference

All custom hooks are encapsulated in `frontend/src/hooks/` and follow strict functional paradigms:

| Hook | File | Purpose & Parameters |
| :--- | :--- | :--- |
| `useAuth()` | [`useAuth.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useAuth.js) | Consumes `AuthContext`. Returns active session data and auth actions. |
| `useEvents(filters)` | [`useEvents.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useEvents.js) | Fetches paginated events from `/events`. Supports `search`, `category`, `venue`, `sort`, `page`, and `limit`. Falls back to mock data if offline. |
| `useEventDetails(id)` | [`useEventDetails.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useEventDetails.js) | Fetches a single event by ID including keynote speaker roster, registered count, and user bookmark/registration flags. |
| `useUserRegistrations()` | [`useRegistrations.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useRegistrations.js) | Queries all confirmed tickets and registrations for the logged-in attendee (`/user/registrations`). |
| `useRegisterEvent()` | [`useRegistrations.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useRegistrations.js) | Mutation for booking a seat and executing mock card payment (`POST /events/:id/register`). Invalidates `['events']` and `['event', id]`. |
| `useCancelRegistration()` | [`useRegistrations.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useRegistrations.js) | Mutation for canceling an existing registration (`DELETE /events/:id/register`). Restores seat quota automatically. |
| `useBookmarks()` | [`useBookmarks.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useBookmarks.js) | Queries saved workshops for the authenticated user (`/user/bookmarks`). |
| `useToggleBookmark()` | [`useBookmarks.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useBookmarks.js) | Mutation to toggle bookmark status on an event (`POST /events/:id/bookmark`). |
| `useCreateComment(eventId)` | [`useComments.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useComments.js) | Mutation to post a review or question on an event (`POST /events/:id/comments`). |
| `useDeleteComment(eventId)` | [`useComments.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useComments.js) | Mutation to remove user's own comment (`DELETE /comments/:id`). |
| `useOrganizerDashboard()` | [`useOrganizerDashboard.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useOrganizerDashboard.js) | Fetches aggregate host metrics: Total Hosted Events, Total Attendees, and Gross Revenue ($). |
| `useCreateEvent()` | [`useOrganizerDashboard.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useOrganizerDashboard.js) | Mutation to publish a new event with speaker lineup (`POST /events`). |
| `useUpdateEvent()` | [`useOrganizerDashboard.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useOrganizerDashboard.js) | Mutation to modify an existing event and its keynote speakers (`PUT /events/:id`). |
| `useDeleteEvent()` | [`useOrganizerDashboard.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useOrganizerDashboard.js) | Mutation to permanently delete a hosted event (`DELETE /events/:id`). |
| `useToggleEventStatus()` | [`useOrganizerDashboard.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useOrganizerDashboard.js) | Mutation to toggle event status between `draft` and `published` (`PATCH /events/:id/status`). |
| `useEventAttendees(eventId)`| [`useOrganizerDashboard.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useOrganizerDashboard.js) | Fetches the full participant roster for a specific hosted event. |
| `useProfile()` | [`useProfile.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useProfile.js) | Fetches the latest authenticated user profile from `/auth/me`. |
| `useUpdateProfile()` | [`useProfile.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useProfile.js) | Mutation updating name, bio, website, and avatar (`PUT /user/profile`). |
| `useChangePassword()` | [`useProfile.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/useProfile.js) | Mutation changing account password with old password validation (`PUT /user/change-password`). |
| `usePortal()` | [`usePortal.js`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/hooks/usePortal.js) | Custom hook using `useSyncExternalStore` ensuring client-safe mounting of React Portals into `document.body`. |

---

## 🧩 Component Hierarchy

The UI is modularized into isolated, reusable functional components:

```
App
├── QueryProvider
│   └── AuthProvider
│       └── BrowserRouter
│           ├── Navbar (Dynamic role-based navigation & search trigger)
│           │   └── SearchModal (Mounted to body via createPortal)
│           ├── Routes
│           │   ├── HomePage
│           │   │   ├── HeroSection
│           │   │   ├── FilterToolbar (Category Pills, Venue Select, Grid/List Toggle)
│           │   │   ├── EventGrid
│           │   │   │   ├── EventCard (Progress bar, price chip, bookmark button)
│           │   │   │   └── DigitalPassPreview (Compact ticket pass view)
│           │   │   └── Pagination (Page numbers & previous/next controls)
│           │   │
│           │   ├── EventDetailsPage
│           │   │   ├── EventHeader (Title, organizer, category, share button)
│           │   │   ├── EventBanner
│           │   │   ├── EventDescription (150-word clamp with Show More/Less)
│           │   │   ├── SpeakerRoster
│           │   │   │   └── SpeakerCard (Headshot, role, company, bio, social links)
│           │   │   ├── SeatReservationWidget (Remaining seats progress bar & Price)
│           │   │   ├── BookingModal (Stripe mock credit card form & validation)
│           │   │   ├── CommentList
│           │   │   │   └── CommentItem (Author avatar, date, delete trigger)
│           │   │   └── CommentForm (Authenticated review input)
│           │   │
│           │   ├── AttendeeDashboardPage (Protected: attendee)
│           │   │   ├── AttendeeProfileBanner
│           │   │   ├── AttendeeMetrics (Total Registered, Saved, Total Investment)
│           │   │   ├── BookedEventsTab
│           │   │   │   └── BookedEventCard (Ticket ID, date, cancel registration CTA)
│           │   │   └── SavedEventsTab (Bookmarked events grid)
│           │   │
│           │   ├── OrganizerDashboardPage (Protected: organizer)
│           │   │   ├── OrganizerMetrics (Hosted Events, Registered Attendees, Revenue)
│           │   │   └── HostedEventsOverview
│           │   │
│           │   ├── ManageEventsPage (Protected: organizer)
│           │   │   ├── ManageEventsToolbar (Search & Draft/Published filter)
│           │   │   ├── ManageEventCard (Status toggle pill, edit/delete actions)
│           │   │   └── DeleteConfirmationModal
│           │   │
│           │   ├── CreateEventPage / EditEventPage (Protected: organizer)
│           │   │   ├── EventForm (Title, category, venue, dates, pricing, capacity)
│           │   │   ├── BannerUploadSection (Dropzone file upload & preview)
│           │   │   └── SpeakersBuilder (Dynamic speaker lineup manager)
│           │   │       └── SpeakerFormRow (Speaker fields & photo upload)
│           │   │
│           │   ├── EventAttendeesPage (Protected: organizer)
│           │   │   ├── AttendeesHeader (Event info & export buttons)
│           │   │   ├── AttendeesSearchBar
│           │   │   └── AttendeesTable
│           │   │       └── AttendeeTableRow (Name, email, ticket ID, registered date)
│           │   │
│           │   ├── EditProfilePage (Protected: attendee, organizer)
│           │   │   ├── ProfileInfoForm (Avatar upload, name, bio, website)
│           │   │   ├── PasswordChangeForm (Current password, new password)
│           │   │   └── PasswordStrengthBar (4-color animated entropy meter)
│           │   │
│           │   ├── OrganizerProfilePage (Public showcase)
│           │   │   ├── OrganizerBanner & Verified Badge
│           │   │   ├── OrganizerStats (Events Hosted, Rating, Attendees)
│           │   │   └── HostedEventsGrid
│           │   │
│           │   ├── LoginPage
│           │   ├── RegisterAttendeePage
│           │   ├── RegisterOrganizerPage
│           │   └── NotFoundPage (404 Error state)
│           │
│           ├── Footer
│           └── ToastContainer (Dark theme, bottom-right notifications)
```

---

## 🚦 Routing & Access Control

Routing is implemented in [App.jsx](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/App.jsx) using declarative React Router v7:

| Route Path | View Component | Access Role | Description |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | Public | Explore tech events, filter by category/venue, toggle grid/list view |
| `/events/:id` | `EventDetailsPage` | Public | Full event agenda, keynote speakers, reviews, and seat reservation |
| `/organizers/:id` | `OrganizerProfilePage` | Public | Public showcase of organizer credentials, bio, and hosted events |
| `/login` | `LoginPage` | Public | User authentication with automatic role redirection |
| `/register` | `RegisterAttendeePage` | Public | Attendee onboarding registration |
| `/register-organizer` | `RegisterOrganizerPage`| Public | Organizer onboarding registration with company website |
| `/dashboard` | `AttendeeDashboardPage` | `attendee` | Attendee ticket passes, registered events, and saved workshops |
| `/organizer/dashboard` | `OrganizerDashboardPage`| `organizer` | Host metrics, total ticket revenue, and quick management links |
| `/organizer/events` | `ManageEventsPage` | `organizer` | Host event catalog, draft/published toggle, edit, and deletion |
| `/organizer/events/create`| `CreateEventPage` | `organizer` | Multi-step event creation wizard with dynamic speaker builder |
| `/organizer/events/:id/edit`| `EditEventPage` | `organizer` | Modify published event details, dates, banner, and speaker roster |
| `/organizer/events/:id/attendees`| `EventAttendeesPage` | `organizer` | Real-time participant roster with ticket IDs and payment confirmation |
| `/profile` | `EditProfilePage` | `attendee`, `organizer` | Edit avatar, bio, website, and update password with strength meter |
| `*` | `NotFoundPage` | Public | Pixel-perfect 404 page with return to home navigation |

### Role-Based Header Display Matrix

| Menu Item | Guest | Attendee | Organizer | Target Route |
| :--- | :---: | :---: | :---: | :--- |
| **Home** | ✅ | ✅ | ✅ | `/` |
| **Browse Events** | ✅ | ✅ | ❌ | `/#events` |
| **Host An Event** | ✅ | ❌ | ❌ | `/register-organizer` |
| **Dashboard** | ❌ | ❌ | ✅ | `/organizer/dashboard` |
| **Manage Events** | ❌ | ❌ | ✅ | `/organizer/events` |
| **+ Create Event** | ❌ | ❌ | ✅ | `/organizer/events/create` |
| **My Bookings** | ❌ | ✅ | ❌ | `/dashboard` |
| **Saved Events** | ❌ | ✅ | ❌ | `/dashboard?tab=saved` |
| **Search (`Cmd+K`)**| ✅ | ✅ | ✅ | Opens `SearchModal` |
| **Sign In** | ✅ | ❌ | ❌ | `/login` |
| **Join Free** | ✅ | ❌ | ❌ | `/register` |
| **Profile Menu** | ❌ | ✅ | ✅ | Dropdown (`/profile`, `/dashboard`, Logout) |

---

## 🔌 Backend Integration & REST API

### Axios HTTP Client & Interceptors
The application uses a pre-configured Axios client located at [frontend/src/utils/api.js](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/frontend/src/utils/api.js).

- **Request Interceptor**: Automatically attaches the Bearer token to all outgoing HTTP requests:
  ```javascript
  api.interceptors.request.use((config) => {
    if (currentAccessToken) {
      config.headers.Authorization = `Bearer ${currentAccessToken}`;
    }
    return config;
  });
  ```
- **Response Interceptor (Automatic Token Refresh)**: Listens for `401 Unauthorized` responses. If a token expires during an active session, it catches the error, calls `/auth/refresh` using the `refreshToken`, updates the stored credentials, and retries the original request seamlessly without interrupting the user.

---

### Database Schema (SQLite3)

The persistent database is initialized in [api/db.js](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/api/db.js) with 6 core tables:

```mermaid
erDiagram
    USERS ||--o{ EVENTS : hosts
    USERS ||--o{ REGISTRATIONS : reserves
    USERS ||--o{ BOOKMARKS : saves
    USERS ||--o{ COMMENTS : writes
    EVENTS ||--o{ SPEAKERS : features
    EVENTS ||--o{ REGISTRATIONS : registers
    EVENTS ||--o{ BOOKMARKS : bookmarked_by
    EVENTS ||--o{ COMMENTS : reviewed_by

    USERS {
        INTEGER id PK
        TEXT name
        TEXT email UK
        TEXT password
        TEXT role "attendee | organizer"
        TEXT avatar
        TEXT bio
        TEXT website
        TEXT created_at
    }

    EVENTS {
        INTEGER id PK
        INTEGER organizer_id FK
        TEXT title
        TEXT description
        TEXT category
        TEXT venue
        TEXT date
        TEXT start_time
        TEXT end_time
        REAL price
        INTEGER capacity
        INTEGER registered_count
        TEXT banner
        TEXT status "draft | published"
        TEXT created_at
    }

    SPEAKERS {
        INTEGER id PK
        INTEGER event_id FK
        TEXT name
        TEXT role
        TEXT company
        TEXT photo
        TEXT bio
        TEXT social_url
    }

    REGISTRATIONS {
        INTEGER id PK
        INTEGER user_id FK
        INTEGER event_id FK
        TEXT ticket_id UK
        TEXT status "confirmed | cancelled"
        REAL paid_amount
        TEXT card_last4
        TEXT registered_at
    }

    BOOKMARKS {
        INTEGER id PK
        INTEGER user_id FK
        INTEGER event_id FK
        TEXT created_at
    }

    COMMENTS {
        INTEGER id PK
        INTEGER user_id FK
        INTEGER event_id FK
        TEXT content
        TEXT created_at
    }
```

---

### Comprehensive API Endpoint Reference

**Base URL**: `http://localhost:5001/api`

#### 1. Authentication & User Profile
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register new attendee (`name`, `email`, `password`) |
| `POST` | `/auth/register-organizer` | Public | Register new organizer (`name`, `email`, `password`, `website`) |
| `POST` | `/auth/login` | Public | Login with email and password. Returns `accessToken`, `refreshToken`, and user object |
| `POST` | `/auth/refresh` | Public | Exchange `refreshToken` for a fresh `accessToken` |
| `GET` | `/auth/me` | Authenticated | Retrieve current authenticated user profile |
| `PUT` | `/user/profile` | Authenticated | Update user profile (`name`, `bio`, `website`, `avatar`) |
| `PUT` | `/user/change-password` | Authenticated | Change account password (`oldPassword`, `newPassword`) |

#### 2. Event Discovery & Management
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/events` | Public | List paginated events. Params: `search`, `category`, `venue`, `sort`, `page`, `limit` |
| `GET` | `/events/:id` | Public | Retrieve single event details, speaker roster, and registration counts |
| `POST` | `/events` | Organizer | Create a new event with speaker lineup (`title`, `category`, `venue`, `price`, `capacity`, `speakers`) |
| `PUT` | `/events/:id` | Organizer | Update existing event details and speakers roster |
| `DELETE`| `/events/:id` | Organizer | Delete an existing hosted event |
| `PATCH` | `/events/:id/status` | Organizer | Toggle event status between `draft` and `published` |

#### 3. Seat Registration & Bookings
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/events/:id/register` | Attendee | Register seat & process mock payment (`cardNumber`, `expiry`, `cvc`, `cardholderName`) |
| `DELETE`| `/events/:id/register` | Attendee | Cancel an active seat registration and restore available capacity |
| `GET` | `/user/registrations` | Attendee | List all booked event tickets and passes for the current attendee |

#### 4. Bookmarks (Saved Workshops)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/events/:id/bookmark` | Authenticated | Toggle bookmark status for an event (Add/Remove) |
| `GET` | `/user/bookmarks` | Authenticated | Retrieve all bookmarked events for the current user |

#### 5. Comments & Reviews
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/events/:id/comments` | Authenticated | Post a review or comment on an event (`content`) |
| `DELETE`| `/comments/:id` | Authenticated | Delete a comment (Owner only) |

#### 6. Organizer Dashboard & Attendees
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/organizer/dashboard` | Organizer | Get aggregate analytics: Total Events, Total Attendees, and Gross Revenue |
| `GET` | `/organizer/events/:id/attendees` | Organizer | List all registered participants for a hosted event |

#### 7. Multipart File Uploads
| Method | Endpoint | Access | Field Name | Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/upload/profile` | Authenticated | `avatar` | Upload user profile picture |
| `POST` | `/upload/event` | Authenticated | `banner` | Upload event banner image |
| `POST` | `/upload/speaker` | Authenticated | `photo` | Upload keynote speaker headshot |

---

## 🚀 Getting Started & Setup

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher (or `pnpm` / `yarn`)

---

### 1. Backend Setup

1. Open your terminal and navigate to the `api` directory:
   ```bash
   cd api
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   A ready `.env` file is included. Verify or adjust settings in `api/.env`:
   ```env
   PORT=5001
   JWT_SECRET=eventlws-super-secret-key-2026-batch5
   JWT_REFRESH_SECRET=eventlws-refresh-super-secret-key-2026-batch5
   DATABASE_FILE=./eventlws.db
   ```

4. Seed the SQLite database with initial users, events, and keynote speakers:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm run dev
   # or
   npm start
   ```
   The backend API will be live at:
   👉 **`http://localhost:5001`** (API endpoints under `/api/*`)

---

### 2. Frontend Setup

1. Open a new terminal tab and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Launch the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   👉 **`http://localhost:5173`**

---

### 3. Pre-Configured Test Accounts

The database comes pre-seeded with verified test accounts across both user roles:

| Role | Email Address | Password | Permissions & Preloaded Data |
| :--- | :--- | :--- | :--- |
| **Organizer** | `organizer@eventlws.com` | `organizer123` | **Full Host Access**: 4 Hosted Events, Keynote Speaker rosters, Dashboard Metrics, Revenue ($18,450), and Attendees Roster. |
| **Attendee** | `attendee@eventlws.com` | `attendee123` | **Full Attendee Access**: 1 Confirmed Ticket Booking (`TKT-8849-01`), 1 Saved Workshop, and Comment Privileges. |
| **Attendee (Alternative)** | `john@example.com` | `password123` | Standard Attendee Account. |
| **Attendee (Alternative)** | `jane@example.com` | `password123` | Standard Attendee Account. |

---

## 🧪 Postman Collection & Testing

A complete Postman Collection (v2.1.0) is bundled in the `api/` directory:
- **Collection File**: [`api/Event_LWS_API.postman_collection.json`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/api/Event_LWS_API.postman_collection.json)
- **API Documentation**: [`api/POSTMAN_API_DOCUMENTATION.md`](file:///Volumes/Mac%20Drive/rnextProjects/Assignment%205/api/POSTMAN_API_DOCUMENTATION.md)

### How to Import & Use:
1. Open **Postman**.
2. Click **Import** and drag-and-drop `api/Event_LWS_API.postman_collection.json`.
3. Select any login request under `01. Authentication & Profile -> Login (Attendee)` or `Login (Organizer)`.
4. Click **Send**:
   - The embedded Postman test script **automatically saves the returned `accessToken` and `refreshToken` into the collection variable `{{token}}`**.
   - All subsequent authenticated requests (creating events, booking seats, adding comments) work immediately without manual token copying!

---

## 📄 License & Authors

This project was built as part of the **Learn with Sumit (LWS) Reactive Accelerator Batch 5** by **Rohan**.

Licensed under the **MIT License**. Feel free to use, customize, and extend this codebase for educational and portfolio purposes.

