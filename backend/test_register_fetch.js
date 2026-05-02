async function test() {
  try {
    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'testuser' + Date.now(),
        email: 'test' + Date.now() + '@example.com',
        password: 'password123',
        role: 'user'
      })
    });
    const data = await response.json();
    console.log('Response:', data);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();
