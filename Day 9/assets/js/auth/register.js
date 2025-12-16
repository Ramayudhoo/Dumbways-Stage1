document
  .getElementById("registerForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        document.getElementById("msg").innerText = data.message;
      } else {
        alert("Register successful! Please login.");
        window.location.href = "/login";
      }
    } catch (err) {
      console.error(err);
      document.getElementById("msg").innerText = "Server error";
    }
  });
