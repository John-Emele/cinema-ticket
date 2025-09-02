let booking_btn = document.getElementById("booking-btn");
let booking_time = document.getElementById("booking-time");
let booking_date = document.getElementById("booking-date");
let booking_price = document.getElementById("booking-price");
let booked_movie = document.getElementById("movie-booked");
let users_booking = localStorage.getItem("ticket");
let bd_span = document.getElementById("bd-span");
let bt_span = document.getElementById("bt-span");
// let ticket_details = localStorage.getItem("ticket");
let booked_ticket  = localStorage.getItem("logged-in-USERS")
let date = new Date();
console.log(booked_ticket);
function booking() {
    let users_booked = JSON.parse(users_booking);
    console.log(users_booking);

    booked_movie.innerHTML = users_booked.movie_name;
    document.getElementById("movie-img").src = users_booked.img;
    console.log(users_booked.movie_name);


}
booking();

function booking_details() {
    if (booking_time.value == "" && booking_date.value != "") {
        bt_span.innerHTML = "Time required";
    }
    else {
        bt_span.innerHTML = "";
    }
    if (booking_date.value == "" && booking_time.value != "") {
        bd_span.innerHTML = "Date required";
    }
    else {
        bd_span.innerHTML = "";
    }
    if (booking_time.value == "" && booking_date.value == "") {
        bt_span.innerHTML = "Field must not be empty!";
        bd_span.innerHTML = "Field must not be empty!";
    }
    if (booking_time.value != "" && booking_date.value != "") {
        bt_span.innerHTML = "";
        bd_span.innerHTML = "";
        alert("booking successfull");
        window.location.href = './pay.html';
        let booked_users_ticket = JSON.parse(booked_ticket);
        let user_ticket = JSON.parse(users_booking);
        let ticket_obj = {
            Ticket_id: booked_users_ticket.User_ID,
            time: booking_time.value,
            date: booking_date.value,
            moviename: user_ticket.movie_name ,
        };
        console.log(ticket_obj);
       localStorage.setItem("Ticket-details", JSON.stringify(ticket_obj));
    }



    
}
// booking_details();
booking_btn.addEventListener("click", booking_details);
