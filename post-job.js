
document.getElementById("jobForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const skills = document.getElementById("skills").value.trim();
  const type = document.getElementById("type").value;
  const experience = document.getElementById("experience").value;

  const warning = document.getElementById("warning");

  if (!title || !description || !type || !experience) {
    warning.textContent = "Please fill all required fields.";
    return;
  }

  // Create job object
  const job = {
    title,
    description,
    skills,
    type,
    experience
  };

  // Get existing jobs from localStorage
  let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
  jobs.push(job);

  // Save back to localStorage
  localStorage.setItem("jobs", JSON.stringify(jobs));

  // Clear form
  document.getElementById("jobForm").reset();
  warning.textContent = "";

  alert("Job posted successfully!");

  // Redirect to job listings page
  window.location.href = "job.html";
});
