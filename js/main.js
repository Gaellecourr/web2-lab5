document.addEventListener("DOMContentLoaded", () => {
  const sendBtn = document.getElementById("sendBtn");
  sendBtn.addEventListener("click", userForm);
});

function userForm() {
  const fname = document.getElementById("fname").value.trim();
  const lname = document.getElementById("lname").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const province = document.getElementById("province").value.trim();
  const membership = document.querySelector('input[name="membership"]:checked').value;
  const fullName = `${fname} ${lname}`;
  const outputHTML = `
    <h3>Submitted Information</h3>
    <p><strong>Full Name:</strong> ${fullName}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Address:</strong> ${address}, ${city}, ${province}</p>
    <p><strong>Membership:</strong> ${membership}</p>
  `;
  document.getElementById("output").innerHTML = outputHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  const calcBtn = document.getElementById("calcBtn");
  if (calcBtn) {
    calcBtn.addEventListener("click", myExcelFuns);
  }
});

function myExcelFuns() {
  const numberStr = document.getElementById("numbers").value.trim();
  if (numberStr === "") {
    alert("Please enter some numbers separated by spaces!");
    return;
  }

  const numberArr = numberStr.split(" ").filter(n => n !== "").map(Number);
  let result;

  if (document.getElementById("sum").checked) {
    result = numberArr.reduce((a, b) => a + b, 0);
  } else if (document.getElementById("avg").checked) {
    result = numberArr.reduce((a, b) => a + b, 0) / numberArr.length;
  } else if (document.getElementById("max").checked) {
    result = Math.max(...numberArr);
  } else {
    result = Math.min(...numberArr);
  }

  document.getElementById("excelResult").innerText = `Result: ${result.toFixed(2)}`;
}
