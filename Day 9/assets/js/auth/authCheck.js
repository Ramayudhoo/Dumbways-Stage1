// cek token di localStorage
const token = localStorage.getItem("token");

if (!token) {
  // jika token tidak ada → redirect ke login
  window.location.href = "/login";
}
