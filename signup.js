document.getElementById("registration-form").addEventListener("submit", function (event) {
   event.preventDefault();

   let email = document.getElementById('email').value;
   let user = document.getElementById('username').value;
   let password = document.getElementById('password').value;

   if (email === "" || user === "" || password === "") {
      Swal.fire({
         title: "Registration Required ⚠️",
         icon: "warning",
         confirmButtonText: "OK",
         confirmButtonColor: "#16a34a"
      });
   } else {
      Swal.fire({
         title: "Registration Successful!",
         text:"Welcome To Login 💌",
         icon: "success",
         confirmButtonText: "Continue",
         confirmButtonColor: "#16a34a"
      }).then(() => {
         window.location.href = "login.html";
      });
   }
});