import { db } from "../src/db/index.js";

async function checkColumns() {
  try {
    const res = await db.execute('SELECT column_name, data_type FROM information_schema.columns WHERE table_name = \'users\'');
    console.log('Columns in users table:', res.rows);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    process.exit();
  }
}

checkColumns();
