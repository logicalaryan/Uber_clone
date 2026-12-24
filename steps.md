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
