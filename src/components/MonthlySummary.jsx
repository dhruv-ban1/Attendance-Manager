import { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";

import {
  getMonthKey,
  getMonthLabel,
} from "../utils/date";

function MonthlySummary({
  workers,
  records,
  defaultMonth,
}) {
  const [selectedMonth, setSelectedMonth] =
    useState(defaultMonth || getMonthKey());

  // Calculate attendance for each worker
  const summary = useMemo(() => {
    return workers.map((worker) => {
      const workerRecords = records.filter(
        (record) =>
          record.workerId === worker.id &&
          record.date.startsWith(selectedMonth)
      );

      const present = workerRecords.filter(
        (record) => record.status === "present"
      ).length;

      const absent = workerRecords.filter(
        (record) => record.status === "absent"
      ).length;

      const marked = workerRecords.length;

      const percentage =
        marked > 0
          ? ((present / marked) * 100).toFixed(1)
          : "0.0";

      return {
        ...worker,
        present,
        absent,
        marked,
        percentage,
      };
    });
  }, [workers, records, selectedMonth]);


  // Calculate overall monthly statistics
  const totalPresent = summary.reduce(
    (total, worker) => total + worker.present,
    0
  );

  const totalAbsent = summary.reduce(
    (total, worker) => total + worker.absent,
    0
  );

  const totalMarked =
    totalPresent + totalAbsent;

  const overallAttendance =
    totalMarked > 0
      ? (
          (totalPresent / totalMarked) *
          100
        ).toFixed(1)
      : "0.0";


  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

        <div>
          <h2 className="text-2xl font-bold text-stone-800">
            Monthly Summary
          </h2>

          <p className="text-stone-500 mt-1">
            Attendance overview for all workers.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-600 mb-2">
            Select Month
          </label>

          <input
            type="month"
            value={selectedMonth}
            onChange={(event) =>
              setSelectedMonth(event.target.value)
            }
            className="border border-stone-300 rounded-lg px-3 py-2 bg-white"
          />
        </div>

      </div>


      {/* Overall Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-stone-200 rounded-xl p-4">

          <p className="text-sm text-stone-500">
            Total Present
          </p>

          <p className="text-2xl font-bold text-green-700 mt-1">
            {totalPresent}
          </p>

        </div>


        <div className="bg-white border border-stone-200 rounded-xl p-4">

          <p className="text-sm text-stone-500">
            Total Absent
          </p>

          <p className="text-2xl font-bold text-red-700 mt-1">
            {totalAbsent}
          </p>

        </div>


        <div className="bg-white border border-stone-200 rounded-xl p-4">

          <p className="text-sm text-stone-500">
            Overall Attendance
          </p>

          <p className="text-2xl font-bold text-blue-700 mt-1">
            {overallAttendance}%
          </p>

        </div>

      </div>


      {/* Worker-wise Summary */}

      <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-stone-200 flex items-center gap-2">

          <BarChart3 size={20} />

          <h3 className="font-semibold">
            {getMonthLabel(selectedMonth)}
          </h3>

        </div>


        {workers.length === 0 ? (

          <div className="p-10 text-center text-stone-500">
            No workers available.
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-stone-50 text-sm text-stone-600">

                <tr>

                  <th className="px-5 py-3 font-medium">
                    Worker
                  </th>

                  <th className="px-5 py-3 font-medium text-center">
                    Present
                  </th>

                  <th className="px-5 py-3 font-medium text-center">
                    Absent
                  </th>

                  <th className="px-5 py-3 font-medium text-center">
                    Marked Days
                  </th>

                  <th className="px-5 py-3 font-medium text-center">
                    Attendance %
                  </th>

                </tr>

              </thead>


              <tbody className="divide-y divide-stone-200">

                {summary.map((worker) => (

                  <tr key={worker.id}>

                    <td className="px-5 py-4">

                      <p className="font-medium">
                        {worker.name}
                      </p>

                      <p className="text-sm text-stone-500">
                        {worker.role}
                      </p>

                    </td>


                    <td className="px-5 py-4 text-center text-green-700 font-medium">
                      {worker.present}
                    </td>


                    <td className="px-5 py-4 text-center text-red-700 font-medium">
                      {worker.absent}
                    </td>


                    <td className="px-5 py-4 text-center">
                      {worker.marked}
                    </td>


                    <td className="px-5 py-4 text-center font-semibold">
                      {worker.percentage}%
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default MonthlySummary;