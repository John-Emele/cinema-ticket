//////trending////////
/////trending-btn/////
let creed_btn = document.getElementById("creed-btn");
let ridge_btn = document.getElementById("ridge-btn");
let og_btn = document.getElementById("og-btn");
let monkey_btn = document.getElementById("monkey-btn");
//////trending-name////
let creed_name = document.getElementById("creed-name");
let ridge_name = document.getElementById("ridge-name");
let  og_name = document.getElementById("og-name");
let monkey_name = document.getElementById("monkey-name");
/////Horror////
////horror-btn/////
let chhorii_btn = document.getElementById("chhorii-btn");
let mouse_btn = document.getElementById("mouse-btn");
let prom_btn = document.getElementById("prom-btn");
let revelations_btn = document.getElementById("revelations-btn");
/////horror-name/////
let chhorii_name = document.getElementById("chhorii-name");
let mouse_name = document.getElementById("mouse-name");
let prom_name = document.getElementById("prom-name");
let revelations_name = document.getElementById("revelations-name");
/////Action////////
//////action-btn////
let man_btn = document.getElementById("man-btn");
let angel_btn = document.getElementById("angel-btn");
let fast_btn = document.getElementById("fast-btn");
let joker_btn = document.getElementById("joker-btn");
///////action-name//////
let man_name = document.getElementById("man-name");
let angel_name = document.getElementById("angel-name");
let fast_name = document.getElementById("fast-name");
let joker_name = document.getElementById("joker-name");
//////sports/////////
/////sport-btn/////
let Amatuer_btn = document.getElementById("Amatuer-btn");
let coach_btn = document.getElementById("coach-btn");
let team_btn = document.getElementById("team-btn");
let hustle_btn = document.getElementById("hustle-btn");
/////sports-name////
let Amatuer_name = document.getElementById("Amatuer-name");
let coach_name = document.getElementById("coach-name");
let team_name = document.getElementById("team-name");
let hustle_name = document.getElementById("hustle-name");

// let MOVIES = [];

/////trending/////
function changecreed(){
   if (creed_btn.className == "creed"){
     let movie_obj= {
         movie_name: creed_name.innerHTML,
         img:"Images/CREED.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
  
}
creed_btn.addEventListener("click", changecreed);

function changeridge(){
      if (ridge_btn.className == "ridge"){
     let movie_obj= {
         movie_name: ridge_name.innerHTML,
         img:"Images/rebel ridge.jfif",
      };
      console.log(movie_obj);
      // MOVIES.push(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
ridge_btn.addEventListener("click", changeridge);

function changeOG(){
      if (og_btn.className == "og"){
     let movie_obj= {
         movie_name: og_name.innerHTML,
         img:"Images/og-2.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
og_btn.addEventListener("click", changeOG);

function changeMonkey(){
      if (monkey_btn.className == "monkey"){
     let movie_obj= {
         movie_name: monkey_name.innerHTML,
         img:"Images/to kill a monkey.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
monkey_btn.addEventListener("click", changeMonkey);

////horror///////
function changechhorii(){
      if (chhorii_btn.className == "chhorii"){
     let movie_obj= {
         movie_name: chhorii_name.innerHTML,
         img:"Images/chhorii 2.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
chhorii_btn.addEventListener("click", changechhorii);
function changemouse(){
      if (mouse_btn.className == "mouse"){
     let movie_obj= {
         movie_name: mouse_name.innerHTML,
         img:"Images/mouse of horror.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
mouse_btn.addEventListener("click", changemouse);
function changeprom(){
      if (prom_btn.className == "prom"){
     let movie_obj= {
         movie_name: prom_name.innerHTML,
         img:"Images/Prom-queen.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
prom_btn.addEventListener("click", changeprom );
function changerev(){
      if (revelations_btn.className == "revelations"){
     let movie_obj= {
         movie_name: revelations_name.innerHTML,
         img:"Images/revelations.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
revelations_btn.addEventListener("click", changerev );



/////action///
function changeman(){
      if (man_btn.className == "man"){
     let movie_obj= {
         movie_name: man_name.innerHTML,
         img:"Images/a working man.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
man_btn.addEventListener("click", changeman);
function chnageAngel(){
      if (angel_btn.className == "angel"){
     let movie_obj= {
         movie_name: angel_name.innerHTML,
         img:"Images/dirty angels.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
angel_btn.addEventListener("click", chnageAngel);
function changefast(){
      if (fast_btn.className == "fast"){
     let movie_obj= {
         movie_name: fast_name.innerHTML,
         img:"Images/Fast x.jpg",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
fast_btn.addEventListener("click", changefast);
function changeJoker(){
      if (joker_btn.className == "joker"){
     let movie_obj= {
         movie_name: joker_name.innerHTML,
         img:"Images/joker.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
joker_btn.addEventListener("click", changeJoker);









/////sports///
function changeamatuer(){
   if (Amatuer_btn.className == "Amatuer"){
     let movie_obj= {
         movie_name: Amatuer_name.innerHTML,
         img:"Images/Amatuer.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
  
}
Amatuer_btn.addEventListener("click", changeamatuer);

function changecoach(){
      if (coach_btn.className == "coach"){
     let movie_obj= {
         movie_name: coach_name.innerHTML,
         img:"Images/coach carter.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
coach_btn.addEventListener("click", changecoach);
function changeteam(){
      if (team_btn.className == "team"){
     let movie_obj= {
         movie_name: team_name.innerHTML,
         img:"Images/reddem team.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
team_btn.addEventListener("click", changeteam);
function changehustle(){
      if (hustle_btn.className == "hustle"){
     let movie_obj= {
         movie_name: hustle_name.innerHTML,
         img:"Images/HUSTLE.jfif",
      };
      console.log(movie_obj);
      localStorage.setItem("ticket", JSON.stringify(movie_obj));
      window.location.href = './booking.html';
      return;
   }
}
hustle_btn.addEventListener("click", changehustle);


