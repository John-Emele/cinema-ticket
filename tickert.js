let Movie_name = document.getElementById("movie-name");
let Movie_date = document.getElementById("movie-date");
let Movie_time = document.getElementById("movie-time");
let USERS_TICKET= document.getElementById("Final-ticket");
let display = localStorage.getItem("Ticket-details");
let TiCkEt = JSON.parse(USERS_TICKET);
console.log(TiCkEt);


// function show_Ticket(){
//     Movie_name.innerHTML = TiCkEt.mOVIE_NAME;
//     Movie_date.innerHTML = TiCkEt.mOVIE_DATE;
//     Movie_time.innerHTML = TiCkEt.mOVIE_TIME;
// }

// show_Ticket();
function show(){
    let ticket_display = JSON.parse(display);
    Movie_name.innerHTML = ticket_display.moviename;
    Movie_date.innerHTML = ticket_display.date;
    Movie_time.innerHTML = ticket_display.time;
}
show();