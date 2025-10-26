<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Admin – Bookings</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; margin: 0; padding: 0; }
    .container { max-width: 1000px; margin: 0 auto; padding: 16px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border-bottom: 1px solid #ddd; padding: 8px; text-align: left; }
    header { background: #1c2541; color: #e0e0e0; }
  </style>
  
</head>
<body>
  <header>
    <div class="container">
      <h1>Admin – Bookings</h1>
    </div>
  </header>
  <main>
    <div class="container">
      <form id="invForm" style="margin-bottom:16px;">
        <h3>Toggle Inventory</h3>
        <label>Room ID <input type="number" name="room_id" required value="1"/></label>
        <label>Date <input type="date" name="date" required/></label>
        <label>Status 
          <select name="status">
            <option value="available">available</option>
            <option value="blocked">blocked</option>
            <option value="booked">booked</option>
          </select>
        </label>
        <button type="submit">Apply</button>
      </form>
      <pre id="invResult" style="display:none; background:#111; color:#9f9; padding:8px; border-radius:6px;"></pre>
      <form id="invListForm" style="margin:16px 0;">
        <h3>List Inventory</h3>
        <label>Room ID <input type="number" name="room_id" required value="1"/></label>
        <label>Start <input type="date" name="start" required/></label>
        <label>End <input type="date" name="end" required/></label>
        <button type="submit">Fetch</button>
      </form>
      <pre id="invListResult" style="display:none; background:#111; color:#9f9; padding:8px; border-radius:6px;"></pre>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Hotel</th>
            <th>Room</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach (($bookings ?? []) as $b): ?>
          <tr>
            <td><?= (int)$b['id'] ?></td>
            <td><?= htmlspecialchars((string)$b['user_id'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars((string)$b['hotel_id'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars((string)$b['room_id'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars((string)$b['check_in'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars((string)$b['check_out'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars((string)$b['status'], ENT_QUOTES, 'UTF-8') ?></td>
          </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </main>
  <script>
  document.addEventListener('submit', async function(e) {
    if (e.target && e.target.id === 'invForm') {
      e.preventDefault();
      const form = e.target;
      const payload = Object.fromEntries(new FormData(form).entries());
      payload.room_id = Number(payload.room_id);
      try {
        const res = await fetch('/api/v1/admin/inventory/status', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const data = await res.json();
        const out = document.getElementById('invResult');
        out.style.display = 'block';
        out.textContent = JSON.stringify(data, null, 2);
      } catch (err) {}
    }
    if (e.target && e.target.id === 'invListForm') {
      e.preventDefault();
      const form = e.target;
      const payload = Object.fromEntries(new FormData(form).entries());
      payload.room_id = Number(payload.room_id);
      try {
        const res = await fetch('/api/v1/admin/inventory/list', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const data = await res.json();
        const out = document.getElementById('invListResult');
        out.style.display = 'block';
        out.textContent = JSON.stringify(data, null, 2);
      } catch (err) {}
    }
  });
  </script>
  
</body>
</html>

