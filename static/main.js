async function submitForm() {
  const name = document.getElementById("name").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const gmail = document.getElementById("gmail").value.trim();
  const btn = document.getElementById("submitBtn");
  const toast = document.getElementById("toast");

  toast.className = "toast";
  toast.textContent = "";

  if (!name || !age || !gmail) {
    toast.className = "toast error";
    toast.textContent = "Please fill in all fields.";
    return;
  }

  if (!gmail.endsWith("@gmail.com")) {
    toast.className = "toast error";
    toast.textContent = "Please enter a valid Gmail address.";
    return;
  }

  btn.textContent = "Enrolling…";
  btn.classList.add("loading");

  try {
    const res = await fetch("/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, gmail })
    });

    const data = await res.json();

    if (res.ok) {
      toast.className = "toast success";
      toast.textContent = "✓ " + data.message;
      document.getElementById("name").value = "";
      document.getElementById("age").value = "";
      document.getElementById("gmail").value = "";
    } else {
      toast.className = "toast error";
      toast.textContent = "✕ " + data.error;
    }
  } catch {
    toast.className = "toast error";
    toast.textContent = "✕ Could not reach the server.";
  }

  btn.textContent = "Enrol Student";
  btn.classList.remove("loading");
}
