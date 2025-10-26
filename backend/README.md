Backend – Online Hotel Booking Service

Run (built-in server):
1) Optional: copy env
   copy env.example .env
2) Start server
   php -S localhost:8000 router.php -t public

Apache/XAMPP:
- Point DocumentRoot (or Alias) to backend/public
- Enable mod_rewrite and AllowOverride All

Endpoints:
- GET /health
- GET /api/v1/hotels
- GET /api/v1/hotels/{id}/rooms
- POST /api/v1/bookings
- GET /hotels (HTML)
 - POST /api/v1/auth/google  {"id_token":"<google-id-token>"}
 - GET /api/v1/auth/me
 - POST /api/v1/auth/logout

Install dependencies:
  cd backend
  composer install
  composer dump-autoload

Code style (PSR-12):
  composer run lint
  composer run lint:fix


