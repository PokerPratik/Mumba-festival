

# FilmFreeway UI Prototype — Academic Case Study

A complete UI-only prototype demonstrating the end-to-end workflow of a film festival submission platform, built with mock data and no backend.

---

## 1. Public Pages (Before Login)

### Home Page
- Hero section with tagline and call-to-action ("Submit Your Film" / "Browse Festivals")
- Stats bar (e.g., "12,000+ Festivals", "500K+ Filmmakers")
- Featured festivals carousel
- How It Works section (3-step visual flow)
- Testimonials section
- Footer with links

### Browse Festivals
- Search bar with filters (category, location, deadline, entry fee)
- Festival cards in a grid showing name, location, deadline, categories, and fee
- Click a festival to see a detail page with full description, rules, and "Submit" button

### How It Works
- Step-by-step visual explainer: Create Account → Add Project → Browse & Submit → Track Results

### Login / Sign Up
- Clean login form (email + password)
- Sign up form (name, email, password, role selection)
- Clicking "Login" navigates to the Dashboard (no real auth, just routing)

---

## 2. Post-Login Pages (Dashboard & Features)

### Dashboard
- Welcome banner with user name
- Summary cards: Total Projects, Active Submissions, Accepted, Pending
- Recent submissions table with status badges (Pending, Under Review, Accepted, Rejected)
- Recommended festivals sidebar/section

### My Projects
- List of user's film/screenplay projects as cards
- Each card shows title, type, year, thumbnail
- "Create New Project" button

### Create / Edit Project
- Multi-step form:
  - Step 1: Basic Info (title, type, logline, genre)
  - Step 2: Credits (director, producer, cast)
  - Step 3: Media (poster upload placeholder, trailer link)
  - Step 4: Review & Save
- All data is mock/local state only

### Submissions
- Table view of all submissions with columns: Festival Name, Project, Date Submitted, Status, Fee
- Filter by status (All, Pending, Accepted, Rejected)
- Click a row to see submission detail

### Profile Page
- User avatar, bio, location, website
- Filmography section listing projects
- Edit Profile button leading to an edit form

### Account Settings
- Tabs: General, Privacy, Security, Payment Methods
- General: Name, email, notification preferences
- Privacy: Profile visibility toggle
- Security: Change password form
- Payment: Saved cards list (mock data)

---

## 3. Navigation & Layout

- **Public pages**: Top navbar with logo, Browse Festivals, How It Works, Login/Sign Up buttons
- **Logged-in pages**: Sidebar navigation with Dashboard, My Projects, Submissions, Browse Festivals, Profile, Settings
- Sidebar is collapsible with icons in mini mode
- Responsive design for mobile viewing

---

## 4. Design & UX

- Clean, modern interface inspired by FilmFreeway's aesthetic
- Consistent color scheme with a dark primary (navy) and accent color (gold/amber)
- Status badges with color coding (green=accepted, yellow=pending, red=rejected, blue=under review)
- Mock data throughout — sample festivals, projects, and submissions pre-populated
- Smooth page transitions via React Router

