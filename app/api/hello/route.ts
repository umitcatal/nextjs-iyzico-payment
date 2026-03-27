export async function GET() {
  // Logic to fetch user data from a database, etc.
  const users = [{ id: 1, name: 'John Doe' }];
  return new Response(JSON.stringify(users), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}