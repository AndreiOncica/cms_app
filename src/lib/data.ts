import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function getUsers() {
    const users = await sql`SELECT * FROM users`
    return users;
}

export async function getInvoices() {
    const invoices = await sql`SELECT * FROM invoices`
    return invoices;
}