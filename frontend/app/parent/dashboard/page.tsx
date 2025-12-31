"use client";

export default function ParentDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Parent Dashboard
      </h1>
      <p className="text-gray-500 mb-8">
        Monitoring & Transparency
      </p>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card title="Student Attendance" value="— %" />
        <Card title="Academic Performance" value="—" />
        <Card title="Fee Status" value="—" />
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section title="Student Overview">
          <Item>Attendance Report</Item>
          <Item>Subject-wise Performance</Item>
          <Item>Test Results</Item>
        </Section>

        <Section title="Fees & Receipts">
          <Item>Fee Status</Item>
          <Item>Payment History</Item>
          <Item>Receipts</Item>
        </Section>

        <Section title="Communication">
          <Item>Institutional Announcements</Item>
          <Item>Alerts & Notices</Item>
        </Section>
      </div>
    </div>
  );
}

/* Reusable components */
const Card = ({ title, value }: any) => (
  <div className="bg-white rounded-xl shadow p-6">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-2xl font-bold mt-1">{value}</p>
  </div>
);

const Section = ({ title, children }: any) => (
  <div className="bg-white rounded-xl shadow p-6">
    <h2 className="font-semibold text-lg mb-3">{title}</h2>
    <ul className="space-y-2 text-gray-600">{children}</ul>
  </div>
);

const Item = ({ children }: any) => <li>• {children}</li>;
