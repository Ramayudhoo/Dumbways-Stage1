document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      document.getElementById("msg").innerText = data.message;
    } else {
      localStorage.setItem("token", data.token);
      alert("Login successful!");
      window.location.href = "/"; // redirect ke home
    }
  } catch (err) {
    console.error(err);
    document.getElementById("msg").innerText = "Server error";
  }
});
