document.getElementById("profile-form").addEventListener("submit", e => {
  e.preventDefault();

  const profile = {
    name: document.getElementById("pname").value,
    email: document.getElementById("pemail").value,
    phone: document.getElementById("pphone").value,
    location: document.getElementById("plocation").value,
    bio: document.getElementById("pbio").value
  };

  localStorage.setItem("userProfile", JSON.stringify(profile));
  updateProgress();
  alert("Profile saved successfully!");
});

function updateProgress() {
  const saved = localStorage.getItem("userProfile");
  const progress = saved ? 100 : 0;
  document.getElementById("progress-value").textContent = `${progress}%`;
}

// Load progress on page load
document.addEventListener("DOMContentLoaded", updateProgress);

