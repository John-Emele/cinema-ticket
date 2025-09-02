let sign_up_firstname = document.getElementById("sign-up-firstname");
let sign_up_lastname = document.getElementById("sign-up-lastname");
let sign_up_gender = document.getElementById("sign-up-gender");
let sign_up_username = document.getElementById("sign-up-username");
let sign_up_email = document.getElementById("sign-up-email");
let sign_up_password = document.getElementById("sign-up-password");
let sign_up_btn = document.getElementById("sign-up-btn");
let user_name = document.getElementById("username");
let sign_up_complete = true;
let user_Arr = [];
let user_iD = crypto.randomUUID();



function sign_up_user() {
    if (sign_up_firstname.value == "") {
        sign_up_firstname.nextElementSibling.innerHTML = "Firstname required";
        sign_up_complete = false;


    }
    else {
        sign_up_firstname.nextElementSibling.innerHTML = "";
        sign_up_complete = true;
        console.log(sign_up_complete);
    }
    if (sign_up_lastname.value == "") {
        sign_up_lastname.nextElementSibling.innerHTML = "Lastname required";
        sign_up_complete = false;
        //  console.log(sign_up_complete);
    }
    else {
        sign_up_lastname.nextElementSibling.innerHTML = "";
        sign_up_complete = true;
    }
    if (sign_up_gender.value == "") {
        sign_up_gender.nextElementSibling.innerHTML = "Gender required";
        sign_up_complete = false;
        //  console.log(sign_up_complete);
    }
    else {
        sign_up_gender.nextElementSibling.innerHTML = "";
        sign_up_complete = true;
    }
    if (sign_up_username.value == "") {
        sign_up_username.nextElementSibling.innerHTML = "Username required";
        sign_up_complete = false;
        //  console.log(sign_up_complete);
    }
    else {
        sign_up_username.nextElementSibling.innerHTML = "";
        sign_up_complete = true;
    }
    if (sign_up_email.value == "") {
        sign_up_email.nextElementSibling.innerHTML = "Email required";
        sign_up_complete = false;
        console.log(sign_up_complete);
    }
    else {
        sign_up_email.nextElementSibling.innerHTML = "";
        sign_up_complete = true;
    }
    console.log(sign_up_complete);
    if (sign_up_password.value == "") {
        sign_up_password.nextElementSibling.innerHTML = "Password required";
        sign_up_complete = false;
        //  console.log(sign_up_complete);
    }
    else {
        sign_up_password.nextElementSibling.innerHTML = "";
        sign_up_complete = true;
    }

    if (sign_up_complete == true){
        let user_info = {
            User_ID: user_iD,
            First_name: sign_up_firstname.value,
            Last_name: sign_up_lastname.value,
            Gender: sign_up_gender.value,
            User_name: sign_up_username.value,
            Email: sign_up_email.value,
            Password: sign_up_password.value,
        };
        let users_signed_up = localStorage.getItem("USERS");
        if (users_signed_up != null) {
            user_Arr = JSON.parse(users_signed_up);
            // user_Arr.push(user_info);
        }
           user_Arr.push(user_info);
        //    console.log(user_Arr);
           localStorage.setItem("USERS", JSON.stringify(user_Arr));
           alert("sign-up successfull");
           window.location.href = './login.html';
    }
}
// sign_up_user()
sign_up_btn.addEventListener("click", sign_up_user);