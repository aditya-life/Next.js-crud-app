import Link from "next/link"

export default async function Page() {
    const data = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await data.json()
    return (
        <div className="py-2">
            {users.map((user) => (
                <div key={user.id} className="border px-4 py-2 mt-2 rounded">
                    <div>
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>
                    </div>
                    <Link href={`/users/${user.id}`} className="text-blue-500">
                        View
                    </Link>
                </div>
            ))}
        </div>
    )
}