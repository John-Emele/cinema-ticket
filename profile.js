let username = document.getElementById("username");
let user_email = document.getElementById("user-email");
let profile_pic = document.getElementById("profile-pic");
let USERS = localStorage.getItem("logged-in-USERS");
let new_ticket = localStorage.getItem("new-ticket");
let logged_users = localStorage.getItem("logged-in-USERS");
let TICKET = localStorage.getItem("ticket");
let TicKET = localStorage.getItem("Ticket-details");
console.log(USERS);
let USERS_profile = JSON.parse(USERS);
let USERS_TICKET = JSON.parse(TICKET);
let movies_payed_for = localStorage.getItem("movies-payed");
let movies_tickets = JSON.parse(movies_payed_for);
let ticket_banner = document.getElementById("ticket-banner");
let NEW = document.getElementById("new");
let view_btn = document.getElementById("view-btn");
// let ticket_banner_2 = document.getElementById("ticket-banner-2");
let user_movie_Arr = [];

function view_profile() {
    // document.getElementById("new-ticket").src = movies_tickets.movie_img;
    if (USERS != null) {
        username.innerHTML = USERS_profile.User_name;
        user_email.innerHTML = USERS_profile.Email;
    }
    if (USERS_profile.Gender == "Male") {
        document.getElementById("profile-pic").src = "Images/man.png";
    }
    else if (USERS_profile.Gender == "Female") {
        document.getElementById("profile-pic").src = "Images/woman.png";
    }
    else {
        document.getElementById("profile-pic").src = "Images/Avatar.png"
    }

    console.log(USERS_profile.Email);
}
view_profile();

// function ticket() {
//     document.getElementById("new-ticket").src = movies_tickets[i].movie_img;
// }
// ticket();



function view_ticket() {
    for (i = 0; i < movies_tickets.length; i++) {
        let users_logged = JSON.parse(logged_users)
        if (movies_tickets[i].user_id == users_logged.User_ID) {
            user_movie_Arr.push(movies_tickets[i]);
            console.log(user_movie_Arr);

            let NEW = "";
            for (i = 0; i < user_movie_Arr.length; i++) {
                console.log(user_movie_Arr[i].movie_img);

                NEW += `
        <div> 
        <div>
        <img src="${user_movie_Arr[i].movie_img}" alt="" >;
        </div>
        <button id="view-btn"  type="button" >View</button>
        </div>
    `;
                ticket_banner.innerHTML = NEW;
            }
        }
    }
}

view_ticket();


// function create_ticket() {
//     let paper = movies_tickets;
//     console.log(paper);
//     for (i = 0; i < paper.length; i++) {
//         ////Trending//
//         if (paper[i].movie_Name == "CREED") {
//             console.log(paper[i].movie_Name);
//             let final_ticket_obj = {
//                 mOVIE_NAME: paper[i].movie_Name,
//                 mOVIE_TIME: paper[i].movie_time,
//                 mOVIE_DATE: paper[i].movie_date,
//             }
//             console.log(final_ticket_obj);
//             localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//             window.location.href = './ticket.html';
//         }
//         // if (paper[i].movie_Name == "Rebel Ridge") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj))
//         //     window.location.href = "./ticket.html";
//         // }
//         // if (paper[i].movie_Name == "The Old Guard 2") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj))
//         //     window.location.href = "./ticket.html";
//         // }
//         // if (paper[i].movie_Name == "To Kill a Monkey") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";
//         // }
//         // //////Horror//
//         // if (paper[i].movie_Name == "chhorii") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";
//         // }
//         // if (paper[i].movie_Name == "Mouse of Horror") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";
//         // }
//         // if (paper[i].movie_Name == "Prom Queen") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";

//         // }
//         // if (paper[i].movie_Name == "Revelations") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";

//         // }
//         // /////Action////
//         // if (paper[i].movie_Name == "A working Man") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";

//         // }
//         // if (paper[i].movie_Name == "Dirty Angels") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";

//         // }
//         // if (paper[i].movie_Name == "Fast X") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";

//         // }
//         // if (paper[i].movie_Name == "The Joker") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";

//         // }
//         // /////Sports/////
//         // if (paper[i].movie_Name == "Amatuer") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";
//         // }
//         // if (paper[i].movie_Name == "Coach Carter") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";
//         // }
//         // if (paper[i].movie_Name == "Redeem Team") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";
//         // }
//         // if (paper[i].movie_Name == "HUSTLE") {
//         //     console.log(paper[i].movie_Name);
//         //     let final_ticket_obj = {
//         //         MOVIE_NAME: paper[i].movie_Name,
//         //         MOVIE_TIME: paper[i].movie_time,
//         //         MOVIE_DATE: paper[i].movie_date,
//         //     }
//         //     console.log(final_ticket_obj);
//         //     localStorage.setItem("Final-ticket", JSON.stringify(final_ticket_obj));
//         //     window.location.href = "./ticket.html";

//         // }
//     }
// }
// view_btn.addEventListener("click", create_ticket);



