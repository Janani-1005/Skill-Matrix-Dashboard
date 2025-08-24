const teamSkills = [
  { name: "Janani", skills: { HTML: "Intermediate", CSS: "Intermediate", JavaScript: "Beginner", React: "None", Python: "Beginner" } },
  { name: "Siva", skills: { HTML: "Advanced", CSS: "Intermediate", JavaScript: "Intermediate", React: "Beginner", Python: "None" } },
  { name: "Keerthi", skills: { HTML: "Beginner", CSS: "Beginner", JavaScript: "None", React: "None", Python: "None" } },
  { name: "Vishal", skills: { HTML: "Advanced", CSS: "Advanced", JavaScript: "Advanced", React: "Intermediate", Python: "Beginner" } },
  { name: "Arun", skills: { HTML: "Intermediate", CSS: "Advanced", JavaScript: "Intermediate", React: "Intermediate", Python: "None" } },
  { name: "Deepa", skills: { HTML: "Advanced", CSS: "Intermediate", JavaScript: "Beginner", React: "None", Python: "Beginner" } },
  { name: "Ramya", skills: { HTML: "Intermediate", CSS: "Intermediate", JavaScript: "Intermediate", React: "Beginner", Python: "Beginner" } },
  { name: "Ajay", skills: { HTML: "Beginner", CSS: "Intermediate", JavaScript: "Intermediate", React: "Intermediate", Python: "Advanced" } },
  { name: "Kavya", skills: { HTML: "Intermediate", CSS: "Intermediate", JavaScript: "Beginner", React: "None", Python: "Intermediate" } },
  { name: "Manoj", skills: { HTML: "Advanced", CSS: "Advanced", JavaScript: "Intermediate", React: "Advanced", Python: "Intermediate" } },
  { name: "Swetha", skills: { HTML: "Intermediate", CSS: "Beginner", JavaScript: "None", React: "None", Python: "Beginner" } },
  { name: "Bala", skills: { HTML: "Beginner", CSS: "Beginner", JavaScript: "Beginner", React: "Beginner", Python: "Beginner" } }
];

const skillList = ["HTML", "CSS", "JavaScript", "React", "Python"];
function getBadgeClass(level) {
  if (level === "Advanced") return "bg-success text-white";
  if (level === "Intermediate") return "bg-warning text-dark";
  if (level === "Beginner") return "bg-danger";
  return "bg-secondary";
}
function buildSkillMatrix() {
  const headerRow = document.getElementById("tableHeaders");
  const body = document.getElementById("tableBody");

  headerRow.innerHTML = "<th>Name</th>";
  skillList.forEach(skill => {
    headerRow.innerHTML += `<th>${skill}</th>`;
  });
  body.innerHTML = "";
  teamSkills.forEach(member => {
    const row = document.createElement("tr");
    row.innerHTML = `<td><strong>${member.name}</strong></td>`;

    skillList.forEach(skill => {
      const level = member.skills[skill] || "None";
      row.innerHTML += `
      <td>
          <span class="badge ${getBadgeClass(level)}">${level}</span>
        </td>
      `;
    });

    body.appendChild(row);
  });
}
function applyFilters() {
  const selectedSkill = document.getElementById("filterSkill").value;
  const selectedLevel = document.getElementById("filterLevel").value;

  const headerRow = document.getElementById("tableHeaders");
  const body = document.getElementById("tableBody");

  headerRow.innerHTML = "<th>Name</th>";
  skillList.forEach(skill => {
    headerRow.innerHTML += `<th>${skill}</th>`;
  });
  body.innerHTML = "";

  teamSkills.forEach(member => {
    const memberLevel = selectedSkill ? (member.skills[selectedSkill] || "None") : null;
    if (selectedSkill && selectedLevel && memberLevel !== selectedLevel) return;

    const row = document.createElement("tr");
    row.innerHTML = `<td><strong>${member.name}</strong></td>`;
    skillList.forEach(skill => {
      const level = member.skills[skill] || "None";
      row.innerHTML += `
        <td>
          <span class="badge ${getBadgeClass(level)}">${level}</span>
        </td>
      `;
    });

    body.appendChild(row);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("filterSkill").addEventListener("change", applyFilters);
  document.getElementById("filterLevel").addEventListener("change", applyFilters);
  document.getElementById("clearFilters").addEventListener("click", () => {
    document.getElementById("filterSkill").value = "";
    document.getElementById("filterLevel").value = "";
    buildSkillMatrix();
  });

  buildSkillMatrix();
});


