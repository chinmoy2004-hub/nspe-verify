 const params = new URLSearchParams(window.location.search);
const ref = params.get("ref");

const result = document.getElementById("result");

if (ref === "452689") {
  result.innerHTML = `
    <p><b>Ref ID:</b> 452689</p>
    <p><b>Name:</b> Chinmoy Goswami</p>
    <p><b>Membership:</b> Student Membership of NSPE</p>
    <p><b>Issue Date:</b> 23rd March 2026</p>
    <p><b>Valid Till:</b> 24th March 2027</p>
    <p style="color:green;"><b>Status:</b> Active ✔</p>
  `;
} else {
  result.innerHTML = `<p style="color:red;">Invalid Membership ❌</p>`;
}