
Plan to create a bus booking app called EliteCab254:

**1. Project Setup:**
    - Initialize a new React project using Vite.
    - Install necessary dependencies: React Router, Axios, Tailwind CSS, a state management library (e.g., Zustand or Redux Toolkit), and a date-fns or moment for date manipulation.
    - Configure Tailwind CSS.

**2. Core Features:**
    - **User Authentication:** Implement simple email/password signup and login. (Optional: Social login)
    - **Bus Listing:** Display available buses with details like route, departure/arrival times, price, and seat availability.
    - **Booking Functionality:**
        - Allow users to select a bus and choose seats.
        - Implement a booking form to collect passenger details.
    - **Payment Integration:** Integrate M-Pesa prompt for payment processing.
    - **Booking Management:** Allow users to view their booking history.
    - **Admin Panel (Basic):** A simple interface for managing buses and viewing bookings.

**3. UI/UX Design:**
    - Create a clean and intuitive user interface.
    - Responsive design for various devices.
    - Use a consistent design system (e.g., Shadcn UI components).
    - Incorporate the social media handle "@elitecab254" and branding "EliteCab254".

**4. Technical Implementation:**
    - **Frontend:** React with Vite.
    - **Styling:** Tailwind CSS.
    - **State Management:** Zustand.
    - **API:** Create a mock API or use a backend service (e.g., Supabase, or a simple Node.js/Express backend) for bus data, bookings, and user management.
    - **Payment:** Implement M-Pesa integration using a third-party API or service.

**5. Deployment:**
    - Choose a suitable hosting platform (e.g., Vercel, Netlify).

**Detailed Steps:**

**Phase 1: Project Setup & Basic UI**
    - Set up the Vite React project.
    - Install and configure Tailwind CSS.
    - Design and implement the main layout components (Header, Footer, Navigation).
    - Create basic pages: Home, Login/Signup, Bus Listing.
    - Add the EliteCab254 branding and social media handle.

**Phase 2: Core Booking Features**
    - Implement user authentication (signup/login).
    - Develop the Bus Listing page with dynamic data.
    - Create the Seat Selection component.
    - Build the Booking Form.
    - Integrate M-Pesa payment prompt.

**Phase 3: Booking Management & Admin**
    - Develop the user's booking history page.
    - Create a basic Admin Panel for bus and booking management.

**Phase 4: Refinement & Deployment**
    - Perform thorough testing.
    - Optimize performance.
    - Deploy the application.

**Agent Assignments:**

- **Frontend Engineer:** Will handle UI development, component creation, state management, and frontend logic. Will be responsible for integrating with the backend API.
- **Backend Engineer:** (If a custom backend is needed) Will handle API development, database interactions, and business logic. For M-Pesa integration, this agent will research and implement the necessary API calls.
- **Supabase Engineer:** (If database and/or edge functions are needed) Will set up the database schema, manage data, and deploy edge functions for backend logic.

**Note:** Since this is a frontend-heavy request with integration points for payment and potentially a backend, we will start with the Frontend Engineer. If backend services are required, we will then engage the Supabase Engineer or Backend Engineer as needed. The M-Pesa integration will require careful research and implementation, potentially involving a backend service.

**Next Steps:**
The Frontend Engineer will start by setting up the project structure, basic UI components, and the initial routing. They will also set up Tailwind CSS and generate any necessary image assets.
