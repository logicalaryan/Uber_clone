# Change Log

## Update: Switched payment note to Cash and Mock Gateway

1. **What happened**
   We updated the `arcitecture.md` file to match the payment method you want to use (Cash and Mock payment instead of Razorpay).

2. **Before**
   The `payments/` folder note in `arcitecture.md` said: `Razorpay orders and webhooks`.

3. **After**
   The `payments/` folder note in `arcitecture.md` now says: `Cash and mock payment gateway`. This now matches `tech_stack.md` and `endpoints.md`.

4. **How it can break**
   This was only a text note change, so it will not break any code right now. However, when you start building the app later, make sure you build the cash and mock payment system (not Razorpay) so everything stays matching.

## Update: Created empty folder and file structure

1. **What happened**
   We created all the empty folders and starter files listed in `arcitecture.md`, with no code inside them yet.

2. **Before**
   The project only had the planning documents (`arcitecture.md`, `endpoints.md`, `tech_stack.md`, `users.md`, `readme.md`, `steps.md`), the UI mockups folder, and an empty `project_production` folder. There were no `web/` or `server/` folders.

3. **After**
   The full skeleton is now in place:
   - `web/src/app/` with `(auth)`, `rider`, `driver`, and `admin` folders, plus `components`, `hooks`, and `lib`.
   - `server/src/modules/` with `auth`, `users`, `location`, `matching`, `trips`, `pricing`, `payments`, `notifications`, and `ratings`, plus `gateway`, `jobs`, `common`, and `server/prisma`.
   - Empty root files `docker-compose.yml` and `.env.example` (alongside the existing empty `readme.md`).

4. **How it can break**
   Since everything is empty and has no code, nothing can crash or break. When you run setup tools later (like Next.js or NestJS), make sure they do not complain about existing empty folders—or put their files inside these folders carefully.

## Update: Added .gitignore file

1. **What happened**
   We created a `.gitignore` file at the root of the project so Git skips private, temporary, and auto-generated files.

2. **Before**
   There was no `.gitignore` file in the project, so secrets (like `.env`), large installed folders (like `node_modules`), and build files could accidentally be saved to Git.

3. **After**
   A new `.gitignore` file now ignores:
   - Secret environment files (`.env`, `.env.*`), while still keeping `.env.example`.
   - Installed packages (`node_modules/`).
   - Build outputs for Next.js (`.next/`, `out/`) and NestJS (`dist/`, `build/`).
   - Logs, test reports, cache files, temporary/upload folders, and local database/Docker data.
   - Computer and code-editor files (`.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`).

4. **How it can break**
   If you ever create a new file that matches one of these ignored patterns and you *do* want to share it on GitHub, Git will silently skip it unless you add an exception line starting with `!` in `.gitignore`.

## Update: Moved frontend and backend folders into project_production

1. **What happened**
   We moved all frontend, backend, and app setup files inside the `project_production` folder to keep planning documents separate from the actual app.

2. **Before**
   `web/`, `server/`, `docker-compose.yml`, and `.env.example` were sitting in the main (root) folder right next to your planning docs (`arcitecture.md`, `endpoints.md`, `tech_stack.md`, `users.md`, `readme.md`, `steps.md`).

3. **After**
   Those app files and folders are now inside `project_production/`:
   - `project_production/web/`
   - `project_production/server/`
   - `project_production/docker-compose.yml`
   - `project_production/.env.example`
   Your planning docs, `.gitignore`, and `Images_ui_mock/` remain in the main folder.

4. **How it can break**
   Later, when you run commands for the frontend, backend, or Docker, you must run them from inside `project_production/` (for example `project_production/web` or `project_production/server`), not from the main folder, or the commands will say the files are missing.

## Update: Created reusable Navbar component

1. **What happened**
   We built the top black navigation bar (`Navbar.tsx`) matching your `Uber clone web screens.pdf` mockup (`RideApp` on the left, links separated by `·` on the right).

2. **Before**
   The `project_production/web/src/components/` folder was empty and there was no navbar.

3. **After**
   A new file `project_production/web/src/components/Navbar.tsx` now exists. It shows `RideApp` on the left and changes the right-side links based on who is using the app (`Ride history · Profile` for riders, `Earnings · Profile` for drivers, and `Users · Drivers · Trips` for admins).

4. **How it can break**
   Right now, Next.js and Tailwind CSS are not installed inside `project_production/web/` yet, so this file cannot run in the browser until you set up Next.js. Also, clicking links like `/rider/history` or `/driver/earnings` will show a 404 page until those pages are created.

## Update: Added Next.js frontend starter files and installed dependencies

1. **What happened**
   We added the starter configuration and layout files needed to run the Next.js frontend inside `project_production/web/` and installed the core packages (`next`, `react`, `react-dom`, `tailwindcss`, `typescript`, `postcss`).

2. **Before**
   `project_production/web/` only had empty folders and `Navbar.tsx`, so the frontend could not run in a browser.

3. **After**
   `project_production/web/` now has `package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx` (which shows the `Navbar`), and `src/app/page.tsx`. Installed packages live in `node_modules/`, which is already listed in `.gitignore`.

4. **How it can break**
   Never delete `package.json` or `node_modules/` before running `npm.cmd run dev`. On Windows PowerShell, use `npm.cmd` instead of `npm` because script execution is disabled on your system.

## Update: Created Rider Sidebar component

1. **What happened**
   We created the left rider booking sidebar (`RiderSidebar.tsx`) matching page 1 of `Uber clone web screens.pdf`.

2. **Before**
   There was only `Navbar.tsx` inside `project_production/web/src/components/`. There was no sidebar for booking rides.

3. **After**
   A new file `project_production/web/src/components/RiderSidebar.tsx` now exists with:
   - `Where to?` heading
   - `Pickup` and `Drop` text boxes
   - `Bike` (₹70), `Auto` (₹120), and `Car · 4 min away` (₹190) buttons you can click to select
   - `Payment` button that switches between `Cash` and `Mock Pay`
   - Black `Request ride` button (currently logs the ride details in the console)

4. **How it can break**
   Like `Navbar.tsx`, this file needs Next.js and Tailwind CSS installed inside `project_production/web/` before it can run in a browser. Also, the `Request ride` button does not call the backend API yet, so clicking it will only print to the browser console until the API is connected.

## Update: Wired RiderSidebar into the home page

1. **What happened**
   We connected `RiderSidebar.tsx` into `src/app/page.tsx` so the sidebar actually shows up on the screen below the navbar.

2. **Before**
   `src/app/page.tsx` only showed placeholder text (`"Navbar preview is live above."`), so `RiderSidebar.tsx` was never rendered.

3. **After**
   `src/app/page.tsx` now displays `<RiderSidebar />` on the left and a gray placeholder box on the right for the future map.

4. **How it can break**
   The map box is only a placeholder right now. Later, when you add Leaflet + OpenStreetMap, replace that `<div>` with your map component.

## Update: Changed Payment button to Payment options dropdown

1. **What happened**
   We changed the payment area in `RiderSidebar.tsx` from a click-to-switch button into a dropdown menu labeled `Payment options`.

2. **Before**
   It showed the word `Payment` on a button that swapped between `Cash` and `Mock Pay` when clicked.

3. **After**
   It now shows `Payment options` with a dropdown menu containing two choices: `Cash` and `Online (mock_up)`.

4. **How it can break**
   If the backend later expects a different payment name (for example `mock` instead of `online_mock_up`), we will need to match that exact name when connecting the API.

## Update: Renamed functions to clear, project-related names

1. **What happened**
   We renamed the components, lists, and action functions in `Navbar.tsx` and `RiderSidebar.tsx` so they clearly describe what they do in this ride-booking app.

2. **Before**
   Names were generic (`Navbar`, `DEFAULT_LINKS`, `RiderSidebar`, `handleRequestRide`), and payment options were repeated in two places.

3. **After**
   - `Navbar.tsx` now uses `RideAppNavbar` and `ROLE_NAV_LINKS`.
   - `RiderSidebar.tsx` now uses `RideBookingSidebar`, `AVAILABLE_RIDES`, `PAYMENT_OPTIONS`, `updatePickupLocation`, `updateDropLocation`, `selectRideVehicle`, `changePaymentOption`, and `submitRideBookingRequest`.
   - The **Request ride** button also stays disabled if pickup or drop is empty.

4. **How it can break**
   If any future page imports `{ Navbar }` or `{ RiderSidebar }` as a named import instead of a default import, it will need to use `RideAppNavbar` or `RideBookingSidebar`.

## Update: Made Pickup and Drop inputs start empty

1. **What happened**
   We cleared the default starting text inside the Pickup and Drop boxes in `RiderSidebar.tsx`.

2. **Before**
   When the page loaded, the boxes started pre-filled with `"KIIT Campus"` and `"Bhubaneswar Station"`.

3. **After**
   When the page reloads, both boxes start empty (`""`) and show the light hint text `"Enter pickup location"` and `"Enter drop location"`.

4. **How it can break**
   Because the boxes now start empty, the **Request ride** button will stay disabled on first load until the user types both a pickup and a drop location.

## Update: Added Log out button and confirmation popup to Navbar

1. **What changed**
   Added a `Log out` button in the top bar and a centered `Log out?` confirmation popup matching `Images_ui_mock/logout.jpg`.

2. **Before**
   The navbar only showed `Ride history · Profile` (or role links) with no way to log out.

3. **Problem**
   Users had no button to sign out on a shared computer, and a direct logout click without asking could sign them out by mistake.

4. **After**
   Clicking `Log out` opens a popup over a dimmed screen with **Cancel** (closes it) and **Log out** (confirms logout via `onLogout`, or logs to console until the backend is connected).

5. **Risk**
   Until `POST /auth/logout` is connected and passed via `onLogout`, clicking the confirm button will only print to the browser console instead of actually ending the user session.

6. **Check**
   `project_production/web/src/components/Navbar.tsx` lines 39–51 and 87–139.

## Update: Added logout image and internal markdown notes to .gitignore

1. **What changed**
   Added `Images_ui_mock/logout.jpg` and the internal planning/instruction `.md` files (`Tokensave.md`, `steps.md`, `arcitecture.md`, `endpoints.md`, `tech_stack.md`) to `.gitignore`.

2. **Before**
   `.gitignore` only ignored `awesome-design-md-main/` for design references. The new `logout.jpg` image and internal `.md` notes were not ignored.

3. **Problem**
   Personal notes, AI rules, and temporary mockup images can clutter your public GitHub repository.

4. **After**
   Git will now skip `Images_ui_mock/logout.jpg` and those 5 `.md` files, while still keeping `readme.md` and your app code tracked.

5. **Risk**
   If any of those files were already committed earlier in Git, `.gitignore` will not remove them until you untrack them manually. Also, collaborators will not see those notes on GitHub.

6. **Check**
   `.gitignore` lines 70–80.
