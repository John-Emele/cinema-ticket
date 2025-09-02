let login_username = document.getElementById("login-username");
let login_password = document.getElementById("login-password");
let login_btn = document.getElementById("login-btn");



// let users = localStorage.getItem("USERS");
// console.log(users);

function login_user() {
    let users = localStorage.getItem("USERS");
    if (users == null) {
        alert("No user found");
        return;
    }

    let users_detail = JSON.parse(users);
    let user_obj = {};

    for (let i = 0; i < users_detail.length; i++) {
        if (users_detail[i].User_name == login_username.value && users_detail[i].Password == login_password.value) {
            user_obj = users_detail[i];
            // console.log(user_obj);
            //  user_obj.push(user_details[i]);
            break;
        }
        else {
            user_obj = {}
        }
    }
    if (user_obj.User_name) {

        // console.log(user_obj.User_name);
        alert("Login successfull");
        
        localStorage.setItem("logged-in-USERS", JSON.stringify(user_obj));
        window.location.href = './movies.html';
    }
    else {
        alert("incorrect username");
        // break;
    }

    

}

login_btn.addEventListener("click", login_user);