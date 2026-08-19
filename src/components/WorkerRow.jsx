import { Check, X, Clock } from "lucide-react";
import { formatTime } from "../utils/date";

function WorkerRow({ worker, record, onMarkAttendance }) {
  const status = record?.status;
  const markedAt = record?.markedAt;

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <h3 className="font-semibold text-lg text-stone-800">
            {worker.name}
          </h3>

          <p className="text-sm text-stone-500">
            {worker.role}
          </p>

          <div className="flex items-center gap-1 mt-2 text-sm text-stone-400">
            <Clock size={14} />

            {markedAt
              ? `Marked at ${formatTime(markedAt)}`
              : "Not marked yet"}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onMarkAttendance(worker.id, "present")}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              status === "present"
                ? "bg-green-600 text-white"
                : "bg-green-50 text-green-700 hover:bg-green-100"
            }`}
          >
            <Check size={18} />
            Present
          </button>

          <button
            onClick={() => onMarkAttendance(worker.id, "absent")}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              status === "absent"
                ? "bg-red-600 text-white"
                : "bg-red-50 text-red-700 hover:bg-red-100"
            }`}
          >
            <X size={18} />
            Absent
          </button>
        </div>
      </div>
    </div>
  );
}

export default WorkerRow;