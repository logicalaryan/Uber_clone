AUTH
POST   /auth/register               # Sign up
POST   /auth/login                  # Log in with email
POST   /auth/google                 # Log in with Google
POST   /auth/refresh                # New access token
POST   /auth/logout                 # End session

USERS
GET    /users/me                    # View profile
PATCH  /users/me                    # Update profile
GET    /users/me/places             # List saved places
POST   /users/me/places             # Save a place
DELETE /users/me/places/:id         # Remove a place

DRIVERS
POST   /drivers/me                  # Create driver profile
GET    /drivers/me                  # View driver profile
PATCH  /drivers/me                  # Update driver profile
PUT    /drivers/me/vehicle          # Add or update vehicle
POST   /drivers/me/documents        # Upload documents
PATCH  /drivers/me/status           # Go online or offline
GET    /drivers/me/earnings         # View earnings
GET    /drivers/nearby?lat=&lng=    # Find nearby drivers

TRIPS
POST   /trips/estimate              # Fare and ETA estimate
POST   /trips                       # Request a ride
GET    /trips                       # Your ride history
GET    /trips/:id                   # Ride details
POST   /trips/:id/accept            # Driver accepts
POST   /trips/:id/reject            # Driver declines
POST   /trips/:id/arrived           # Driver reached pickup
POST   /trips/:id/start             # Start ride
POST   /trips/:id/complete          # End ride
POST   /trips/:id/cancel            # Cancel ride

PAYMENTS
POST   /payments                    # Create payment
GET    /payments/:id                # Payment status
POST   /payments/:id/cash-confirm   # Confirm cash received
POST   /payments/:id/mock-pay       # Simulate online payment
GET    /payments/history            # Past payments

RATINGS
POST   /trips/:id/rating            # Rate rider or driver
GET    /users/:id/ratings           # View ratings

NOTIFICATIONS
POST   /notifications/subscribe     # Enable web push
DELETE /notifications/subscribe     # Disable web push

ADMIN
GET    /admin/users                 # List users
GET    /admin/drivers               # List drivers
PATCH  /admin/drivers/:id/verify    # Approve or reject driver
PATCH  /admin/users/:id/block       # Block or unblock user
GET    /admin/trips                 # List all trips
GET    /admin/stats                 # Dashboard numbers

SOCKET.IO EVENTS
location:update                     # Driver sends position
driver:location                     # Rider receives position
trip:request                        # Driver receives ride offer
trip:status                         # Both receive status changes