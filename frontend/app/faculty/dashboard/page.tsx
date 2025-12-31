"use client";

export default function FacultyDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Faculty Dashboard
      </h1>
      <p className="text-gray-500 mb-8">
        Teaching & Academic Management
      </p>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card title="Assigned Subjects" value="—" />
        <Card title="Divisions" value="—" />
        <Card title="Pending Evaluations" value="—" />
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section title="Teaching Responsibilities">
          <Item>Subjects & Divisions</Item>
          <Item>Timetable</Item>
          <Item>Classroom Posts</Item>
        </Section>

        <Section title="Attendance">
          <Item>Lecture-wise Attendance</Item>
          <Item>Subject-wise Attendance</Item>
        </Section>

        <Section title="Content & Assessments">
          <Item>Upload Notes & Study Materials</Item>
          <Item>Create Assignments</Item>
          <Item>Online & Aptitude Tests</Item>
        </Section>

        <Section title="Evaluation">
          <Item>Evaluate Assignments</Item>
          <Item>Evaluate Tests</Item>
          <Item>Enter Marks & Remarks</Item>
          <Item>Track Student Performance</Item>
        </Section>
      </div>
    </div>
  );
}

/* Shared components */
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
