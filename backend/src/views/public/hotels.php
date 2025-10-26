<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= htmlspecialchars($title ?? 'Hotels', ENT_QUOTES, 'UTF-8') ?></title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; margin: 0; padding: 0; }
    .container { max-width: 960px; margin: 0 auto; padding: 16px; }
    ul { padding-left: 20px; }
    header { background: #1c2541; color: #e0e0e0; }
    main { background: #f8f9fb; min-height: 80vh; }
    a { color: #5bc0be; text-decoration: none; }
    a:hover { text-decoration: underline; }
  </style>
  
</head>
<body>
  <header>
    <div class="container">
      <h1>Online Hotel Booking</h1>
    </div>
  </header>
  <main>
    <div class="container">
      <h2>Available Hotels</h2>
      <ul>
        <?php foreach (($hotels ?? []) as $h): ?>
          <li><?= htmlspecialchars($h['name'] . ' — ' . $h['city'], ENT_QUOTES, 'UTF-8') ?></li>
        <?php endforeach; ?>
      </ul>
      <p><a href="/">Back to API root</a></p>
    </div>
  </main>
  
</body>
</html>

