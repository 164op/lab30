import React from "react";
import "./TeamPage.css";

const teamsData = [
  {
    id: 1,
    name: "Frontend команда",
    color: "blue",
    members: [
      { id: 1, name: "Аліна Коваль",    role: "UI/UX Designer" },
      { id: 2, name: "Богдан Шевченко", role: "React Developer" },
      { id: 3, name: "Дарина Мельник",  role: "CSS Specialist" },
    ],
  },
  {
    id: 2,
    name: "Backend команда",
    color: "green",
    members: [
      { id: 1, name: "Олег Бондаренко", role: "Node.js Developer" },
      { id: 2, name: "Ірина Савченко",  role: "Database Engineer" },
    ],
  },
  {
    id: 3,
    name: "QA команда",
    color: "purple",
    members: [
      { id: 1, name: "Максим Ткаченко", role: "QA Engineer" },
      { id: 2, name: "Софія Гриценко",  role: "Test Automation" },
      { id: 3, name: "Назар Лисенко",   role: "Manual Tester" },
    ],
  },
];

function Member({ name, role }) {
  return (
    <div className="member-card">
      <div className="member-avatar">
        {name.charAt(0)}
      </div>
      <div>
        <p className="member-name">{name}</p>
        <p className="member-role">{role}</p>
      </div>
    </div>
  );
}

function Team({ name, members, color }) {
  return (
    <div className={`team-card team-card--${color}`}>
      <h3 className="team-name">{name}</h3>
      <div className="members-list">
        {members.map((m) => (
          <Member key={m.id} name={m.name} role={m.role} />
        ))}
      </div>
    </div>
  );
}

function TeamList({ teams }) {
  return (
    <div className="team-list">
      {teams.map((t) => (
        <Team key={t.id} name={t.name} members={t.members} color={t.color} />
      ))}
    </div>
  );
}

function TeamHeader() {
  return (
    <header className="team-header">
      <h1>Наші команди</h1>
      <p className="header-sub">Познайомтесь із учасниками проєкту</p>
    </header>
  );
}

function TeamFooter() {
  return (
    <footer className="team-footer">
      <div className="footer-col">
        <span className="footer-label">Контакт</span>
        <span className="footer-value">team@example.com</span>
      </div>
      <div className="footer-col">
        <span className="footer-label">Група</span>
        <span className="footer-value">КН-321</span>
      </div>
    </footer>
  );
}

function TeamPage() {
  return (
    <div className="team-page">
      <TeamHeader />
      <TeamList teams={teamsData} />
      <TeamFooter />
    </div>
  );
}

export default TeamPage;