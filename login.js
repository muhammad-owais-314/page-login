let loginbtn  = document.getElementById('loginbtn')
let message = document.getElementById('message')


let usersData = JSON.parse(localStorage.getItem("users"));
console.log(usersData)

loginbtn.addEventListener('click', () =>{

let email = document.getElementById('email').value;
let password = document.getElementById('password').value;


let foundUser = usersData.find(user => user.email == email);
if(foundUser){
        if(password == foundUser.password){
            console.log('Login Successfull!');


            location.href = 'home.html'

            sessionStorage.setItem('loginUser',JSON.stringify(foundUser));


        }
        else
        {
            console.log('Password is incorrect!')
            message.innerText = 'Password is incorrect!'
        }
    }
    else
    {
        console.log("User not Found!")
        message.innerText = 'User not Found!'

    }
})

                   //    EYE ICON
 const password = document.getElementById("password");
 const eye = document.getElementById("eye");

eye.addEventListener("click", function () {

  // agar password hidden hai
  if (password.type === "password") {
    password.type = "text"; // show password

    eye.innerHTML = `<i class="fa-solid fa-eye-slash"></i>`;
  } 
  else {
    password.type = "password"; // hide password

    eye.innerHTML = `<i class="fa-solid fa-eye"></i>`;
  }

});

$(document).ready(function () {

  var emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  var passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,15}$/;




  // Reusable validation function
  function validateField(input, regex) {
    if (regex.test(input.val())) {
      input.addClass("is-valid").removeClass("is-invalid");
      return true;
    } else {
      input.addClass("is-invalid").removeClass("is-valid");
      return false;
    }
  }



  $("#email").keyup(function () {
    validateField($(this), emailRegex);
  });

  $("#password").keyup(function () {
    validateField($(this), passwordRegex);
  });






  loginbtn.addEventListener("click", () => {

  let emailInput = $("#email");
  let passwordInput = $("#password");

  let isEmailValid = validateField(emailInput, emailRegex);
  let isPasswordValid = validateField(passwordInput, passwordRegex);

  // ❌ agar koi bhi invalid hai
  if (!isEmailValid || !isPasswordValid) {
    message.innerText = "Please enter valid data!";
    return;
  }

  // ✅ valid hai to aagay ka code chalega
});




// button disabled 
$("#loginbtn").prop("disabled", true);


function checkLoginInputs() {
  let email = $("#email").val().trim();
  let password = $("#password").val().trim();

  if (email !== "" && password !== "") {
    $("#loginbtn").prop("disabled", false); // enable
  } else {
    $("#loginbtn").prop("disabled", true); // disable
  }
}

// run on typing
$("#email, #password").on("keyup", function () {
  checkLoginInputs();
});






})