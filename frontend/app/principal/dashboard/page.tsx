"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/utils/axiosInstance";

interface PendingUser {
  _id: string;
  email: string;
  role_id: "STUDENT" | "FACULTY" | "PARENT";
  phone_number?: string;
  createdAt: string;
}

export default function PrincipalDashboard() {
  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  /* =========================
     FETCH PENDING REQUESTS
  ========================= */
  const fetchPendingUsers = async () => {
    try {
      const res = await axiosInstance.get(
        "/principal/pending"
      );
      setPendingUsers(res.data.data);
    } catch (error) {
      console.error("Failed to fetch pending users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  /* =========================
     APPROVE USER
  ========================= */
  const approveUser = async (userId: string) => {
    setActionLoading(userId);
    try {
      await axiosInstance.post(`/principal/approve/${userId}`);
      setPendingUsers((prev) =>
        prev.filter((user) => user._id !== userId)
      );
    } catch (error) {
      alert("Approval failed");
    } finally {
      setActionLoading(null);
    }
  };

  /* =========================
     REJECT USER
  ========================= */
  const rejectUser = async (userId: string) => {
    setActionLoading(userId);
    try {
      await axiosInstance.post(`/principal/reject/${userId}`);
      setPendingUsers((prev) =>
        prev.filter((user) => user._id !== userId)
      );
    } catch (error) {
      alert("Rejection failed");
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* ================= HEADER ================= */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Principal Dashboard
        </h1>
        <p className="text-gray-500">
          Academic & People Management Overview
        </p>
      </div>

      {/* ================= OVERVIEW ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <OverviewCard title="Total Students" value="—" />
        <OverviewCard title="Total Faculty" value="—" />
        <OverviewCard
          title="Pending Requests"
          value={pendingUsers.length.toString()}
        />
      </div>

      {/* ================= PENDING REQUESTS ================= */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">
          Pending Registration Requests
        </h2>

        {loading ? (
          <p className="text-gray-500">Loading requests...</p>
        ) : pendingUsers.length === 0 ? (
          <p className="text-gray-500">
            No pending registration requests 🎉
          </p>
        ) : (
          <div className="space-y-4">
            {pendingUsers.map((user) => (
              <div
                key={user._id}
                className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg p-4"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {user.email}
                  </p>
                  <p className="text-sm text-gray-500">
                    Role: {user.role_id}
                  </p>
                </div>

                <div className="flex gap-3 mt-3 md:mt-0">
                  <button
                    disabled={actionLoading === user._id}
                    onClick={() => approveUser(user._id)}
                    className="px-4 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-60"
                  >
                    Approve
                  </button>
                  <button
                    disabled={actionLoading === user._id}
                    onClick={() => rejectUser(user._id)}
                    className="px-4 py-1.5 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-60"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================
   SMALL COMPONENT
========================= */
const OverviewCard = ({
  title,
  value,
}: {
  title: string;
  value: string;
}) => {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800 mt-1">
        {value}
      </p>
    </div>
  );
};
