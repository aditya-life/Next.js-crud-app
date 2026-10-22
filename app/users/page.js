import Link from "next/link";

export default async function Page() {
  const data = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  const users = await data.json();

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Users Directory</h1>
          <p className="text-gray-500 text-sm">
            Fetched server-side via Next.js Server Components
          </p>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
          {users.length} Users Found
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {users.map((user) => (
          <div
            key={user.id}
            className="border border-gray-200 bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white font-semibold flex items-center justify-center">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-xs text-gray-500">@{user.username}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-1">
                📧 <span className="font-medium">{user.email}</span>
              </p>
              <p className="text-sm text-gray-600 mb-1">
                🏢 <span>{user.company?.name || "Independent"}</span>
              </p>
              <p className="text-xs text-gray-400">
                📍 {user.address?.city || "Remote"}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
              <Link
                href={`/users/${user.id}`}
                className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition"
              >
                View & Edit Profile &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}