import { useEffect, useState } from "react";

import Header from "./components/Header";
import Login from "./components/Login";
import DailyAttendance from "./components/DailyAttendance";
import WorkerManagement from "./components/WorkerManagement";
import MonthlySummary from "./components/MonthlySummary";

import { supabase } from "./lib/supabase";

import { todayKey, getMonthKey } from "./utils/date";

import {
  getWorkers,
  createWorker,
  deleteWorker,
} from "./services/workers";

import {
  getAllAttendance,
  upsertAttendance,
} from "./services/attendance";


function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [workers, setWorkers] = useState([]);
  const [records, setRecords] = useState([]);

  const [activeTab, setActiveTab] =
    useState("attendance");

  const [selectedDate, setSelectedDate] =
    useState(todayKey());

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // Check login status and listen for changes
  useEffect(() => {
    async function getInitialSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setSession(session);
      setAuthLoading(false);
    }

    getInitialSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setAuthLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);


  // Load application data only after login
  useEffect(() => {
    if (!session) {
      setWorkers([]);
      setRecords([]);
      return;
    }

    async function loadInitialData() {
      try {
        setLoading(true);
        setError("");

        const [
          workersData,
          attendanceData,
        ] = await Promise.all([
          getWorkers(),
          getAllAttendance(),
        ]);

        const formattedRecords =
          attendanceData.map((record) => ({
            id: record.id,
            workerId: record.worker_id,
            date: record.date,
            status: record.status,
            markedAt: record.marked_at,
          }));

        setWorkers(workersData);
        setRecords(formattedRecords);

      } catch (err) {
        console.error(err);

        setError(
          "Could not load data from the database."
        );
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, [session]);


  async function addWorker(name, role) {
    try {
      setError("");

      const newWorker =
        await createWorker(name, role);

      setWorkers((currentWorkers) => [
        ...currentWorkers,
        newWorker,
      ]);

    } catch (err) {
      console.error(err);
      setError("Could not add worker.");
    }
  }


  async function removeWorker(workerId) {
    try {
      setError("");

      await deleteWorker(workerId);

      setWorkers((currentWorkers) =>
        currentWorkers.filter(
          (worker) =>
            worker.id !== workerId
        )
      );

      setRecords((currentRecords) =>
        currentRecords.filter(
          (record) =>
            record.workerId !== workerId
        )
      );

    } catch (err) {
      console.error(err);
      setError("Could not remove worker.");
    }
  }


  async function markAttendance(workerId, status) {
    try {
      setError("");

      const savedRecord =
        await upsertAttendance({
          workerId,
          date: selectedDate,
          status,
        });

      const formattedRecord = {
        id: savedRecord.id,
        workerId: savedRecord.worker_id,
        date: savedRecord.date,
        status: savedRecord.status,
        markedAt: savedRecord.marked_at,
      };

      setRecords((currentRecords) => {

        const existingIndex =
          currentRecords.findIndex(
            (record) =>
              record.workerId === workerId &&
              record.date === selectedDate
          );

        if (existingIndex !== -1) {
          const updatedRecords = [
            ...currentRecords,
          ];

          updatedRecords[existingIndex] =
            formattedRecord;

          return updatedRecords;
        }

        return [
          ...currentRecords,
          formattedRecord,
        ];
      });

    } catch (err) {
      console.error(err);

      setError(
        "Could not save attendance."
      );
    }
  }


  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <p className="text-stone-600">
          Checking login...
        </p>
      </div>
    );
  }


  if (!session) {
    return <Login />;
  }


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <p className="text-stone-600">
          Loading attendance data...
        </p>
      </div>
    );
  }


  const selectedDateRecords =
    records.filter(
      (record) =>
        record.date === selectedDate
    );

  const currentMonth = getMonthKey();


  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">

      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">

        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {activeTab === "attendance" && (
          <DailyAttendance
            workers={workers}
            records={selectedDateRecords}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            markAttendance={markAttendance}
          />
        )}

        {activeTab === "workers" && (
          <WorkerManagement
            workers={workers}
            addWorker={addWorker}
            removeWorker={removeWorker}
          />
        )}

        {activeTab === "summary" && (
          <MonthlySummary
            workers={workers}
            records={records}
            defaultMonth={currentMonth}
          />
        )}

      </main>
    </div>
  );
}

export default App;