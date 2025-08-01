import Link from "next/link";

export default async function Users() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();

  return (
    <div>
      <h1>User List</h1>
      <p>This is the user page content.</p>
      <ul>
        {users.map((user: { id: number; name: string; email: string }) => (
          <li key={user.id}>
            <Link href={`/users/${user.id}`}>
              <h3>{user.name} - {user.email}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
