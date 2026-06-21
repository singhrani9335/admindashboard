const users = [
  {
    id: 1,
    name: "Ravi Kumar",
    email: "ravi@gmail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Amit Singh",
    email: "amit@gmail.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Verma",
    email: "priya@gmail.com",
    role: "User",
    status: "Active",
  },
  {
    id: 4,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Sneha Gupta",
    email: "sneha@gmail.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: 6,
    name: "Arjun Mehta",
    email: "arjun@gmail.com",
    role: "User",
    status: "Active",
  },
];

export default function UsersTable() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl p-6 mt-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Recent Users
          </h2>

          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage users, permissions and account status
          </p>
        </div>

        <button className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-indigo-700 transition shadow-md">
          View All Users
        </button>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">

              <th className="text-left py-4 px-3 text-slate-900 dark:text-white font-bold">
                User
              </th>

              <th className="text-left py-4 px-3 text-slate-900 dark:text-white font-bold">
                Email
              </th>

              <th className="text-left py-4 px-3 text-slate-900 dark:text-white font-bold">
                Role
              </th>

              <th className="text-left py-4 px-3 text-slate-900 dark:text-white font-bold">
                Status
              </th>

              <th className="text-left py-4 px-3 text-slate-900 dark:text-white font-bold">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition duration-200"
              >

                {/* User */}
                <td className="py-4 px-3">
                  <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                      {user.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {user.name}
                      </p>

                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        ID #{user.id}
                      </p>
                    </div>

                  </div>
                </td>

                {/* Email */}
                <td className="px-3 text-slate-800 dark:text-slate-300 font-medium">
                  {user.email}
                </td>

                {/* Role */}
                <td className="px-3">
                  <span className="bg-blue-100 dark:bg-slate-800 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
                    {user.role}
                  </span>
                </td>

                {/* Status */}
                <td className="px-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      user.status === "Active"
                        ? "bg-green-100 dark:bg-slate-800 text-green-700 dark:text-green-400"
                        : "bg-red-100 dark:bg-slate-800 text-red-700 dark:text-red-400"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-3">
                  <div className="flex gap-2">

                    <button className="px-4 py-2 bg-blue-100 dark:bg-slate-800 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-slate-700 transition font-medium">
                      Edit
                    </button>

                    <button className="px-4 py-2 bg-red-100 dark:bg-slate-800 text-red-700 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-slate-700 transition">
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}