// Skill details info
const skillDetails = {
  Python: "Proficient in Python programming including data analysis and automation and pandas and numPY .",
  HTML: "Experienced in building semantic and responsive web pages.",
  CSS: "Skilled in styling websites using CSS including Flexbox and Grid.",
  JavaScript: "Knowledge of JavaScript for interactive web functionality.",
  SQL: "Understanding of SQL for managing and querying databases."
};
window.onload = function() {
  const skills = document.querySelectorAll(".skills-list li");
  const skillInfoDiv = document.createElement("div");
  skillInfoDiv.style.marginTop = "20px";
  skillInfoDiv.style.fontWeight = "bold";
  skillInfoDiv.style.color = "#4b0082";
  skillInfoDiv.id = "skillInfo";
  
  const skillsSection = document.getElementById("skills");
  skillsSection.appendChild(skillInfoDiv);

  skills.forEach(skill => {
    skill.style.cursor = "pointer";
    skill.addEventListener("click", () => {
      skillInfoDiv.textContent = skillDetails[skill.textContent] || "Information not available.";
    });
  });
};
document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent actual form submission for demo

  // Display confirmation message
  const formSection = this.parentElement;
  let messageDiv = document.getElementById("submitMessage");
  if (!messageDiv) {
    messageDiv = document.createElement("div");
    messageDiv.id = "submitMessage";
    messageDiv.style.color = "green";
    messageDiv.style.fontWeight = "bold";
    messageDiv.style.marginTop = "15px";
    formSection.appendChild(messageDiv);
  }
  messageDiv.textContent = "Your response is submitted";

  // Optionally clear the form
  this.reset();
});
