let pay_method = document.getElementById("pay-method");
let accnt_num = document.getElementById("accnt-num");
let amnt = document.getElementById("amnt");
let user_accnt = document.getElementById("user-accnt");
let pay_number = document.getElementById("pay-number");
let Pay_btn = document.getElementById("Pay-btn");
let pay_details = localStorage.getItem("Ticket-details");
let user_div = document.getElementById("user-div");
let payment_check = false;
let user_pay = [];



function payment_method() {
    if (pay_method.value === "Bank Transfer") {
        pay_method.nextElementSibling.innerHTML = `Account Number:7010083267 <br> Account name:flexpay `
        if(user_div.className == "hide"){
            user_div.className = "user-amnt";
        }
    }
    if(pay_method.value === "Card"){
        pay_method.nextElementSibling.innerHTML = ""
         if(user_div.className == "user-amnt"){
            user_div.className = "hide";
        }
    }
    
}

pay_method.addEventListener("change", payment_method);

function payment() {
    if (pay_method.value == "Bank Transfer") {
        if (accnt_num.value == "") {
            accnt_num.nextElementSibling.innerHTML = "Account number required";
            payment_check = true;
            console.log(payment_check);
        }
        else {
            accnt_num.nextElementSibling.innerHTML = "";
            payment_check = false;
        }
        if (amnt.value == "") {
            amnt.nextElementSibling.innerHTML = "Amount required";
            payment_check = true;
        }
        else {
            amnt.nextElementSibling.innerHTML = "";
            payment_check = false;
        }
        if (user_accnt.value == "") {
            user_accnt.nextElementSibling.innerHTML = "Account Number required";
            payment_check = true;
        }
        else {
            user_accnt.nextElementSibling.innerHTML = "";
            payment_check = false;
        }
        if (accnt_num.value != "" && accnt_num.value != "7010083267") {
            accnt_num.nextElementSibling.innerHTML = "Invalid account number";
        }
        if (user_accnt.value != "" && amnt.value != "20000") {
            amnt.nextElementSibling.innerHTML = "wrong value";
        }
        if (user_accnt.value != "" && user_accnt.value.length < 10 || user_accnt.value.length > 10) {
            user_accnt.nextElementSibling.innerHTML = "Invalid account number";
        }
        if (accnt_num.value == "7010083267" && amnt.value == "20000" && user_accnt.value.length == 10 ) {
            alert(`payment acknowledged 
        Amount:₦20,000 `)
            window.location.href = "./ticket.html";

        }
    }
    else if (pay_method.value == "Card") {
        if (accnt_num.value == "") {
            accnt_num.nextElementSibling.innerHTML = "Account number required";
            payment_check = true;
            console.log(payment_check);
        }
        else {
            accnt_num.nextElementSibling.innerHTML = "";
            payment_check = false;
        }
        if (amnt.value == "") {
            amnt.nextElementSibling.innerHTML = "Ammount required";
            payment_check = true;
        }
        else {
            amnt.nextElementSibling.innerHTML = "";
            payment_check = false;
        }
        if (accnt_num.value.length < 10 || accnt_num.value.length > 10) {
            accnt_num.nextElementSibling.innerHTML = "Invalid account number";
            payment_check = false;
        }
        if(amnt.value != "20000"){
            amnt.nextElementSibling.innerHTML = "wrong amount";
            payment_check = true;
        }
        else{
             amnt.nextElementSibling.innerHTML = "";
             payment_check = false;
        }
        if (accnt_num.value.length == 10 && amnt.value == "20000") {
            alert(`payment acknowledged 
             Amount:₦20,000 `)
            window.location.href = "./ticket.html"
            payment_check = false;
        }
        else{
            payment_check = true;
        }
    }
    let booked_payed =  JSON.parse(pay_details);
    if (payment_check == false){
        let movies= localStorage.getItem("ticket");
        let mov = JSON.parse(movies)
        let users_payed = localStorage.getItem("logged-in-USERS");
        let credit_user = JSON.parse(users_payed);
        let credit_obj = {
            user_id : credit_user. User_ID,
            movie_Name: mov.movie_name,
            movie_img: mov.img,
            Payment_type: pay_method.value,
            account_number:accnt_num.value,
            amount:amnt.value,
            movie_time: booked_payed.time,
            movie_date: booked_payed.date,
        };
        let user_mov = localStorage.getItem("movies-payed")
        if(user_mov != null){
             user_pay = JSON.parse(user_mov);
        }
         user_pay.push(credit_obj);
        console.log(credit_obj);
        localStorage.setItem("movies-payed", JSON.stringify(user_pay));
    
    }
}
Pay_btn.addEventListener("click", payment);

