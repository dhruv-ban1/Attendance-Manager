import { useState } from "react";
import { UserPlus, Trash2, Users } from "lucide-react";

function WorkerManagement({
  workers,
  addWorker,
  removeWorker,
}) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) return;

    addWorker(name.trim(), role.trim());

    setName("");
    setRole("");
  }

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-bold text-stone-800">
          Workers
        </h2>

        <p className="text-stone-500 mt-1">
          Add and manage workers.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-stone-200 rounded-xl p-5"
      >
        <h3 className="font-semibold text-lg mb-4">
          Add Worker
        </h3>

        <div className="grid sm:grid-cols-3 gap-3">

          <input
            type="text"
            placeholder="Worker name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            className="border border-stone-300 rounded-lg px-3 py-2"
          />

          <input
            type="text"
            placeholder="Role (optional)"
            value={role}
            onChange={(event) =>
              setRole(event.target.value)
            }
            className="border border-stone-300 rounded-lg px-3 py-2"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-4 py-2"
          >
            <UserPlus size={18} />
            Add Worker
          </button>

        </div>
      </form>

      <div className="bg-white border border-stone-200 rounded-xl">

        <div className="p-5 border-b border-stone-200 flex items-center gap-2">
          <Users size={20} />

          <h3 className="font-semibold">
            All Workers ({workers.length})
          </h3>
        </div>

        {workers.length === 0 ? (
          <div className="p-8 text-center text-stone-500">
            No workers added yet.
          </div>
        ) : (
          <div className="divide-y divide-stone-200">

            {workers.map((worker) => (
              <div
                key={worker.id}
                className="flex items-center justify-between p-4"
              >
                <div>
                  <p className="font-medium">
                    {worker.name}
                  </p>

                  <p className="text-sm text-stone-500">
                    {worker.role}
                  </p>
                </div>

                <button
                  onClick={() => {
                    const confirmed = window.confirm(
                      `Remove ${worker.name}?`
                    );

                    if (confirmed) {
                      removeWorker(worker.id);
                    }
                  }}
                  className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
                  title="Remove worker"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}

export default WorkerManagement;