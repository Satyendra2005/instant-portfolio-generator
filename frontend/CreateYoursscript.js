function addEducation() {
  let div = document.createElement("div");
  div.className = "form-group";
  div.innerHTML =
    '<input type="text" placeholder="Degree, University, Year, Marks/CGPA" class="education-input">';
  document.getElementById("education-section").appendChild(div);
}
function addProject() {
  let div = document.createElement("div");
  div.className = "form-group";
  div.innerHTML =
    '<input type="text" placeholder="Title, Description, Duration, Role" class="project-input">';
  document.getElementById("projects-section").appendChild(div);
}
function addAchievement() {
  let div = document.createElement("div");
  div.className = "form-group";
  div.innerHTML =
    '<input type="text" placeholder="Achievement / Certification" class="achievement-input">';
  document.getElementById("achievements-section").appendChild(div);
}
function showPreview() {
  document.getElementById("preview-name").innerText =
    document.getElementById("name").value || "Your Name";
  document.getElementById("preview-contact").innerText =
    (document.getElementById("email").value || "Email") +
    " | " +
    (document.getElementById("phone").value || "Phone") +
    " | " +
    (document.getElementById("address").value || "Address") +
    " | " +
    (document.getElementById("linkedin").value || "LinkedIn");

  document.getElementById("preview-objective").innerText =
    document.getElementById("objective").value || "";

  let eduList = document.getElementById("preview-education");
  eduList.innerHTML = "";
  document.querySelectorAll(".education-input").forEach((input) => {
    if (input.value.trim() !== "") {
      let li = document.createElement("li");
      li.innerText = input.value;
      eduList.appendChild(li);
    }
  });

  document.getElementById("preview-skills").innerText =
    document.getElementById("skills").value || "";

  let projList = document.getElementById("preview-projects");
  projList.innerHTML = "";
  document.querySelectorAll(".project-input").forEach((input) => {
    if (input.value.trim() !== "") {
      let li = document.createElement("li");
      li.innerText = input.value;
      projList.appendChild(li);
    }
  });

  let achList = document.getElementById("preview-achievements");
  achList.innerHTML = "";
  document.querySelectorAll(".achievement-input").forEach((input) => {
    if (input.value.trim() !== "") {
      let li = document.createElement("li");
      li.innerText = input.value;
      achList.appendChild(li);
    }
  });
}
function downloadPDF() {
  const element = document.getElementById("preview");
  const opt = {
    margin: 0.3,
    filename: "My_CV.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };
  html2pdf().from(element).set(opt).save();
}
// Firebase frontend config (add to your HTML)
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Firebase Auth functions
async function signUp(email, password, name) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(
      email,
      password
    );
    await userCredential.user.updateProfile({ displayName: name });

    // Get ID token
    const idToken = await userCredential.user.getIdToken();

    // Verify token with backend
    const response = await fetch("/api/auth/verify-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem("token", data.token);
      return { success: true };
    } else {
      return { success: false, message: data.message };
    }
  } catch (error) {
    return { success: false, message: error.message };
  }
}

async function signIn(email, password) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(
      email,
      password
    );
    const idToken = await userCredential.user.getIdToken();

    const response = await fetch("/api/auth/verify-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem("token", data.token);
      return { success: true };
    } else {
      return { success: false, message: data.message };
    }
  } catch (error) {
    return { success: false, message: error.message };
  }
}
