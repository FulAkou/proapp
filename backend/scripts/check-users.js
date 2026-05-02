import { db } from "../src/db/index.js";
import { users } from "../src/db/schema.js";

async function check() {
  try {
    const allUsers = await db.select().from(users);
    console.log('Users in DB:', allUsers.map(u => ({ id: u.id, username: u.username, email: u.email, role: u.role })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    process.exit();
  }
}

check();
