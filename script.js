
const jobCardsContainer = document.getElementById("job-cards");
const applyModal = document.getElementById("apply-modal");
const closeModal = document.getElementById("close-modal");
const applyForm = document.getElementById("apply-form");

let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
let selectedJob = null;

function displayJobs(list) {
  jobCardsContainer.innerHTML = "";
  if (list.length === 0) {
    jobCardsContainer.innerHTML = "<p>No jobs posted yet.</p>";
    return;
  }
  list.forEach((job, index) => {
    jobCardsContainer.innerHTML += `
      <div class="job-card">
        <h3>${job.title}</h3>
        <p><strong>Description:</strong> ${job.description}</p>
        <p><strong>Skills:</strong> ${job.skills}</p>
        <p><strong>Type:</strong> ${job.type}</p>
        <p><strong>Experience:</strong> ${job.experience}</p>
        <button class="btn-accent apply-btn" data-index="${index}">Apply Now</button>
      </div>
    `;
  });

  // Apply button listeners
  document.querySelectorAll(".apply-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      selectedJob = jobs[e.target.dataset.index];
      applyModal.style.display = "block";
    });
  });
}

// Close modal
closeModal.addEventListener("click", () => {
  applyModal.style.display = "none";
});

// Submit application
applyForm.addEventListener("submit", e => {
  e.preventDefault();
  const application = {
    jobTitle: selectedJob.title,
    company: selectedJob.company || "N/A",
    location: selectedJob.location || "N/A",
    type: selectedJob.type,
    experience: selectedJob.experience,
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    resume: document.getElementById("resume").value
  };

  let applications = JSON.parse(localStorage.getItem("jobApplications")) || [];
  applications.push(application);
  localStorage.setItem("jobApplications", JSON.stringify(applications));

  alert("Application submitted successfully!");
  applyForm.reset();
  applyModal.style.display = "none";
});

displayJobs(jobs);




