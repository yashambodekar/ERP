"use client";

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Student Dashboard
      </h1>
      <p className="text-gray-500 mb-8">
        Learning & Academic Tracking
      </p>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card title="Overall Attendance" value="— %" />
        <Card title="Upcoming Assignments" value="—" />
        <Card title="Pending Tests" value="—" />
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section title="Academic Overview">
          <Item>Subject-wise Attendance</Item>
          <Item>Test Results</Item>
          <Item>Mark Sheets</Item>
          <Item>Academic History</Item>
        </Section>

        <Section title="Learning & Access">
          <Item>Notes & Study Materials</Item>
          <Item>Classroom Content</Item>
          <Item>Certificates</Item>
          <Item>Fee Receipts</Item>
        </Section>

        <Section title="Submissions">
          <Item>Assignments</Item>
          <Item>Online Tests</Item>
          <Item>Aptitude Exams</Item>
        </Section>

        <Section title="Notifications">
          <Item>Notices</Item>
          <Item>Alerts</Item>
          <Item>Announcements</Item>
        </Section>
      </div>
    </div>
  );
}

/* Components */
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
