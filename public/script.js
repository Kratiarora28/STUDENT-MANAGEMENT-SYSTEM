// Open Enrollment Form
function openEnroll(courseName) {
  document.getElementById("enrollModal").style.display = "block";
  document.getElementById("courseTitle").innerText = "Enroll for " + courseName;
  document.getElementById("course").value = courseName;
}

// Close Enrollment Form
function closeEnroll() {
  document.getElementById("enrollModal").style.display = "none";
}

// Close Thankyou Popup
function closeThankyou() {
  document.getElementById("thankyouModal").style.display = "none";
}


// Handle Form Submission
document.getElementById("enrollForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  const formData = {
    course: document.getElementById("course").value,
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value
  };

  // Send data to backend (Node + MongoDB API)
  try {
    const response = await fetch("http://localhost:5000/api/enrollments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      closeEnroll();
      document.getElementById("thankyouModal").style.display = "block";
      document.getElementById("enrollForm").reset();
    } else {
      alert("Error submitting form. Please try again.");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Server not reachable.");
  }
});