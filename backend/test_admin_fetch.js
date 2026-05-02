async function test() {
  try {
    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'admin' + Date.now(),
        email: 'admin' + Date.now() + '@example.com',
        password: 'password123',
        role: 'admin'
      })
    });
    const data = await response.json();
    console.log('Response:', data);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();
