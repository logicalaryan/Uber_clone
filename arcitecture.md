uber-clone/
├── web/                      # Single Next.js app for all roles
│   └── src/
│       ├── app/
│       │   ├── (auth)/       # Login and signup pages
│       │   ├── rider/        # Book, track and pay for rides
│       │   ├── driver/       # Go online, accept and complete trips
│       │   └── admin/        # Manage users, drivers and trips
│       ├── components/       # Reusable UI and map components
│       ├── hooks/            # Socket and geolocation logic
│       └── lib/              # API client and helpers
├── server/                   # NestJS backend
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/         # Login, tokens and roles
│   │   │   ├── users/        # Rider and driver profiles
│   │   │   ├── location/     # Live driver positions and nearby search
│   │   │   ├── matching/     # Assigns a driver to a request
│   │   │   ├── trips/        # Ride status and history
│   │   │   ├── pricing/      # Fare calculation
│   │   │   ├── payments/     # Cash and mock payment gateway
│   │   │   ├── notifications/ # Web push alerts
│   │   │   └── ratings/      # Ratings and reviews
│   │   ├── gateway/          # Socket.IO real-time events
│   │   ├── jobs/             # BullMQ background tasks
│   │   └── common/           # Guards, filters and shared utilities
│   └── prisma/               # Database schema and migrations
├── docker-compose.yml        # Runs PostgreSQL, Redis and OSRM locally
├── .env.example              # Sample environment variables
└── README.md                 # Setup instructions