import { CalendarDays, Users, CheckCircle2, XCircle, Clock3 } from "lucide-react";

import WorkerRow from "./WorkerRow";
import { formatDate, todayKey } from "../utils/date";

function DailyAttendance({
  workers,
  records,
  selectedDate,
  setSelectedDate,
  markAttendance,
}) {
  function getRecord(workerId) {
    return records.find(
      (record) => record.workerId === workerId
    );
  }

  const presentCount = records.filter(
    (record) => record.status === "present"
  ).length;

  const absentCount = records.filter(
    (record) => record.status === "absent"
  ).length;

  const unmarkedCount =
    workers.length - records.length;

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

        <div>
          <h2 className="text-2xl font-bold text-stone-800">
            Daily Attendance
          </h2>

          <p className="text-stone-500 mt-1">
            Mark attendance for your workers.
          </p>
        </div>

        <div className="flex items-end gap-2">

          <div>
            <label className="block text-sm font-medium text-stone-600 mb-2">
              Select Date
            </label>

            <input
              type="date"
              value={selectedDate}
              max={todayKey()}
              onChange={(event) =>
                setSelectedDate(event.target.value)
              }
              className="border border-stone-300 rounded-lg px-3 py-2 bg-white"
            />
          </div>

          <button
            onClick={() => setSelectedDate(todayKey())}
            className="border border-stone-300 bg-white hover:bg-stone-50 rounded-lg px-4 py-2 font-medium text-sm"
          >
            Today
          </button>

        </div>

      </div>


      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3">

        <CalendarDays className="text-blue-600" />

        <div>
          <p className="font-semibold text-blue-900">
            {formatDate(selectedDate)}
          </p>

          <p className="text-sm text-blue-700">
            {records.length} of {workers.length} workers marked
          </p>
        </div>

      </div>


      {/* Attendance Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-stone-200 rounded-xl p-4">

          <div className="flex items-center gap-3">

            <div className="p-2 rounded-lg bg-green-50 text-green-600">
              <CheckCircle2 size={22} />
            </div>

            <div>
              <p className="text-sm text-stone-500">
                Present
              </p>

              <p className="text-2xl font-bold text-stone-800">
                {presentCount}
              </p>
            </div>

          </div>

        </div>


        <div className="bg-white border border-stone-200 rounded-xl p-4">

          <div className="flex items-center gap-3">

            <div className="p-2 rounded-lg bg-red-50 text-red-600">
              <XCircle size={22} />
            </div>

            <div>
              <p className="text-sm text-stone-500">
                Absent
              </p>

              <p className="text-2xl font-bold text-stone-800">
                {absentCount}
              </p>
            </div>

          </div>

        </div>


        <div className="bg-white border border-stone-200 rounded-xl p-4">

          <div className="flex items-center gap-3">

            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Clock3 size={22} />
            </div>

            <div>
              <p className="text-sm text-stone-500">
                Not Marked
              </p>

              <p className="text-2xl font-bold text-stone-800">
                {unmarkedCount}
              </p>
            </div>

          </div>

        </div>

      </div>


      {workers.length === 0 ? (

        <div className="bg-white border border-dashed border-stone-300 rounded-xl p-10 text-center">

          <Users
            size={40}
            className="mx-auto text-stone-400 mb-3"
          />

          <h3 className="font-semibold text-stone-700">
            No workers added yet
          </h3>

          <p className="text-sm text-stone-500 mt-1">
            Go to the Workers tab to add your workers.
          </p>

        </div>

      ) : (

        <div className="space-y-3">

          {workers.map((worker) => (

            <WorkerRow
              key={worker.id}
              worker={worker}
              record={getRecord(worker.id)}
              onMarkAttendance={markAttendance}
            />

          ))}

        </div>

      )}

    </div>
  );
}

export default DailyAttendance;