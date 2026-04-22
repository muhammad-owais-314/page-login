// let singupForm = document.getElementById("signupForm");
// let signupbtn = document.getElementById("signupbtn");
// let alertMessage = document.getElementById("alertMessage");

// const users = [];



// signupbtn.addEventListener("click", () => {
//   let firstName = document.getElementById("firstName").value;
//   let lastName = document.getElementById("lastName").value;
//   let age = document.getElementById("age").value;
//   let city = document.getElementById("city").value;
//   let Country = document.getElementById("country").value;
//   let email = document.getElementById("email").value;
//   let password = document.getElementById("password").value;

//   const userobj = {
//     firstName,
//     lastName,
//     age,
//     city,
//     Country,
//     email,
//     password,
//   };

// users.push(userobj)

// localStorage.setItem('users',JSON.stringify(users))
// console.log(users)

// alertMessage.classList.remove('hidden')
// signupForm.reset()


// //   console.log(userObj);
// });


// $(document).ready(function () {


//   // Regex rules
//   var nameRegex = /^[A-Za-z]+$/;
//   var emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
//   var passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,15}$/;
//   var ageRegex = /^[0-9]{1,3}$/;




//   // Reusable validation function
//   function validateField(input, regex) {
//     if (regex.test(input.val())) {
//       input.addClass("is-valid").removeClass("is-invalid");
//       return true;
//     } else {
//       input.addClass("is-invalid").removeClass("is-valid");
//       return false;
//     }
//   }



//   // Live validation
//   $("#firstName").keyup(function () {
//     validateField($(this), nameRegex);
//   });


//   $("#lastName").keyup(function () {
//     validateField($(this), nameRegex);
//   });


//   $("#city").keyup(function () {
//     validateField($(this), nameRegex);
//   });


//   $("#country").keyup(function () {
//     validateField($(this), nameRegex);
//   });


//   $("#age").keyup(function () {
//     validateField($(this), ageRegex);
//   });


//   $("#email").keyup(function () {
//     validateField($(this), emailRegex);
//   });


//   $("#password").keyup(function () {
//     validateField($(this), passwordRegex);
//   });
// })


let signupForm = document.getElementById("signupForm");
let signupbtn = document.getElementById("signupbtn");
let alertMessage = document.getElementById("alertMessage");

// LocalStorage se purana data lo (important fix)
let users = JSON.parse(localStorage.getItem("users")) || [];

// ✅ Empty field check function
function checkEmpty(input) {
  if (input.value.trim() === "") {
    input.classList.add("is-invalid");
    return false;
  } else {
    input.classList.remove("is-invalid");
    return true;
  }
}

signupbtn.addEventListener("click", (e) => {
  e.preventDefault(); // form reload stop

  let firstName = document.getElementById("firstName");
  let lastName = document.getElementById("lastName");
  let age = document.getElementById("age");
  let city = document.getElementById("city");
  let country = document.getElementById("country");
  let email = document.getElementById("email");
  let password = document.getElementById("password");

  // ✅ Empty validation
  let isEmptyValid =
    checkEmpty(firstName) &&
    checkEmpty(lastName) &&
    checkEmpty(age) &&
    checkEmpty(city) &&
    checkEmpty(country) &&
    checkEmpty(email) &&
    checkEmpty(password);

  // ❌ Agar koi field khali ho
  if (!isEmptyValid) {
    alertMessage.classList.remove("hidden");
    alertMessage.innerText = "⚠️ Please fill all fields!";
    return;
  }

  // ✅ Regex validation (jQuery function use kar rahe hain)
  let isRegexValid =
    validateField($("#firstName"), nameRegex) &&
    validateField($("#lastName"), nameRegex) &&
    validateField($("#city"), nameRegex) &&
    validateField($("#country"), nameRegex) &&
    validateField($("#age"), ageRegex) &&
    validateField($("#email"), emailRegex) &&
    validateField($("#password"), passwordRegex);

  if (!isRegexValid) {
    alertMessage.classList.remove("hidden");
    alertMessage.innerText = "⚠️ Please enter valid data!";
    return;
  }

  // ✅ Sab sahi ho gaya
  const userobj = {
    firstName: firstName.value,
    lastName: lastName.value,
    age: age.value,
    city: city.value,
    country: country.value,
    email: email.value,
    password: password.value,
  };

  users.push(userobj);
  localStorage.setItem("users", JSON.stringify(users));

  console.log(users);

  alertMessage.classList.remove("hidden");
  alertMessage.innerText = "✅ Signup Successful!";

  signupForm.reset();
});
// ================= EYE SHOW UNSHOW PART =================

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





// ================= jQuery PART =================
$(document).ready(function () {

  // Regex rules
  window.nameRegex = /^[A-Za-z]+$/;
  window.emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  window.passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,15}$/;
  window.ageRegex = /^[0-9]{1,3}$/;

  // Reusable validation function
  window.validateField = function (input, regex) {
    if (regex.test(input.val())) {
      input.addClass("is-valid").removeClass("is-invalid");
      return true;
    } else {
      input.addClass("is-invalid").removeClass("is-valid");
      return false;
    }
  };

  // Live validation
  $("#firstName").keyup(function () {
    validateField($(this), nameRegex);
  });

  $("#lastName").keyup(function () {
    validateField($(this), nameRegex);
  });

  $("#city").keyup(function () {
    validateField($(this), nameRegex);
  });

  $("#country").keyup(function () {
    validateField($(this), nameRegex);
  });

  $("#age").keyup(function () {
    validateField($(this), ageRegex);
  });

  $("#email").keyup(function () {
    validateField($(this), emailRegex);
  });

  $("#password").keyup(function () {
    validateField($(this), passwordRegex);
  });


    //  BTN DISABLE


      $("#signupbtn").prop("disabled", true);
  function checkInputs() {
  let allFilled = true;

  $("#signupForm input").each(function () {
    if ($(this).val().trim() === "") {
      allFilled = false;
    }
  });

  if (allFilled) {
    $("#signupbtn").prop("disabled", false); // enable
  } else {
    $("#signupbtn").prop("disabled", true); // disable
  }
}
$("#signupForm input").on("keyup", function () {
  checkInputs();
});


});
