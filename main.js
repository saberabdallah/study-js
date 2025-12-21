


// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... dom  event 95 .................


    let element = document.getElementById("el");

    console.log(element.classList);
    console.log( typeof element.classList);
    console.log(element.classList.length);
    console.log(element.classList.contains("one"));
    console.log(element.classList.contains("saber"));
    console.log(element.classList.item("2"));


    element.onclick = function( ) {

        // element.classList.add("fbfbfb","vvdvdv", "yyyy");
        // element.classList.remove("one", "first");
        // element.classList.toggle("saber");
        // element.classList.toggle("p1");
        // element.classList.replace("p1","saber");


    }

    







// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... dom  event 94 .................


    // let one = document.querySelector(".one");
    // let two = document.querySelector(".two");
    // let tree = document.querySelector(".tree");

    // window.onload = function() {

    //     one.focus();
    // };

    // one.onblur = function() {

    //     two.focus();
    // };

    // tree.onblur = function() {

    //     document.links[0].click();
    // };



// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ...............  dom 93 .................
// ...............  طريقة عملٍ فاليديشن للفورم .................



// let username = document.querySelector("[name = username]");
// let age = document.querySelector("[name= age]");


// document.forms[0].onsubmit = function(e) {

//     let namevalid = false ;
//     let agevalid = false ;


//     if( username.value !== ""  && username.value.length <= 10  ) {

//         namevalid = true
//     }


//     if( age.value !== "" ) {

//         agevalid = true
//     }


//     if ( namevalid === false || agevalid === false ) {

//         e.preventDefault();
//     }

// }









// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ...............  dom 91 .................

// let element = document.querySelector("div")

// console.log(element.children);
// console.log(element.children[0]);
// console.log(element.children[1]);

// console.log(element.childNodes[0]);
// console.log(element.childNodes[1]);

// console.log(element.firstChild);
// console.log(element.lastChild);

// console.log(element.firstElementChild);
// console.log(element.lastElementChild);

// console.log(element);






// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ...............  dom 90 .................




// let range = 10;
// for(let i = 0 ; i <= range ; i++){


//     let mymainelement = document.createElement("div");
//     let myheading = document.createElement("h3");
//     let myparagraph = document.createElement("p");
    
    
//     mymainelement.className = "product";
//     myheading.setAttribute("class","heading-produt");
//     myparagraph.setAttribute("class","paragraph-produt");
    
//     let myheading_text = document.createTextNode("product title");
//     let myparagraph_text = document.createTextNode("product describtion");
    
    
    
//     myheading.appendChild(myheading_text);
//     myparagraph.appendChild(myparagraph_text);
    
//     mymainelement.appendChild(myheading);
//     mymainelement.appendChild(myparagraph);

//     document.body.appendChild(mymainelement);
// }

// document.body.appendChild(mymainelement);



// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ...............  dom 89 .................


// let myelement = document.createElement("div");
// let myAttribute = document.createAttribute("data-custom");
// let mytext = document.createTextNode(" hello i am saber");
// let mycoment = document.createComment(" this is div");


// myelement.className = "name";

// myelement.setAttributeNode(myAttribute);
// myelement.setAttribute("title","ele")


//     // append comment to element
// myelement.appendChild(mycoment);


//     // append text to element
// myelement.appendChild(mytext);

//     // append element to body
// document.body.appendChild(myelement);


// console.log(myelement);




// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ...............  dom 88 .................

//  let myP = document.getElementsByTagName("p")[0];


//  if (myP.hasAttributes()){

//     console.log("has Attributes");
//  } else {

//     console.log("has no Attributes");
//  }

// ..............................................................................

//  if (myP.hasAttribute("title")) {

//     if( myP.getAttribute("title") === ""){

//         myP.removeAttribute("title");
//     } else {

//         myP.setAttribute("title", "new-paragraph");
//     }
//  } else {

//     myP.setAttribute("title", "type-paragraph");
//  }







// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ...............  dom 87 .................


// let myLink = document.querySelector(".link");

// console.log(myLink.getAttribute("class"));
// console.log(myLink.getAttribute("href"));


// myLink.setAttribute("href" , "http://google.com");
// myLink.setAttribute("title" , "قووقل");
// myLink.setAttribute("class" , "google");
// myLink.setAttribute("id" , "google");





// let myelement = document.querySelector("#my-div");

// console.log(myelement);
// console.log(myelement.innerHTML);
// console.log(myelement.textContent);

// myelement.innerHTML = "hi saber how are you <span>hi omar </span> ";
// myelement.textContent = "hi saber how are you <span>hi omar </span> ";

// document.images[0].src ="http://google.com";
// document.images[0].alt  =" img-try";
// document.images[0].title  =" img-try";
// document.images[0].id  =" 12";
// document.images[0].className =" img1";







// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ...............  dom 86 .................



// console.log(document.title);
// console.log(document.body);
// console.log(document.forms[0]);
// console.log(document.forms[0].one);
// console.log(document.forms[0].one.value);
// console.log(document.forms[0].two.value);
// console.log(document.links);
// console.log(document.links[0]);
// console.log(document.links[0].href);





// let myquerySelector = document.querySelector("#my-div");
// let myquerySelectorall = document.querySelectorAll(".my-span");
//     console.log(myquerySelectorall[1]);        
    
//     console.log("###############################################################");




// let myquerySelector = document.querySelector("#my-div");
// let myquerySelector = document.querySelector(".my-span");
//     console.log(myquerySelector);    
    
//     console.log("###############################################################");





    // let myClassNameelement = document.getElementsByClassName("my-span");

    // console.log(myClassNameelement);    
    // console.log(myClassNameelement[1]);
    // console.log(myClassNameelement[0]);
    
  
    // console.log("###############################################################");




// let myTagNameelement = document.getElementsByTagName("p");

//     console.log(myTagNameelement);
//     myTagNameelement[0].innerHTML = " test " ;
//     console.log(myTagNameelement[0]);
    
  
//     console.log("###############################################################");



//  let myidelement = document.getElementById("my-div");
//     console.log(myidelement);
//     console.log(myidelement.innerHTML);

//     console.log("###############################################################");






// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... object function 82 .................


// let user = {

// age : 20,
//  doubleAge : function() {
//     return user.age * 2;
//  },

// };
// console.log(user);
// console.log(user.age);
// console.log(user.doubleAge);


// let obj = Object.create({});

// obj.name = "sleyman";
//  console.log(obj);

//  console.log("###############################################");

//  let copyobj = Object.create(user);
//  console.log(copyobj);
// console.log(copyobj.age);
// console.log(user.doubleAge);






// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... object function 81 .................


//  let user = {};
// let user = new Object();


//  console.log(user);


//  user.name ="saber";
//  user["age"] = 25 ;
//  user["salary"] = 1500 ;
//  user.name = "saber abdallah";

//  console.log(user);


// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... object function 80 .................


// let user = {

// name : "saber",
// age : 23,
// skils : ["html", "css", "js", "react", "nodejs"],
// availlable : false,

//  adress : {
//     ksa : "riyadh",
//     egypt : {
//         one : "cairo",
//         two : "alexandria",
//     }
//  },

//  checkAv : function() {

//     if ( user.availlable === true) {
//         return ` free for work`;
//     } else {
//         return ` not free`;
//     }
//  }

// }

// console.log(user.name);
// console.log(user.age);
// console.log(user.skils);
// console.log(user.skils.join(" | "));
// console.log(user.skils[2]);
// console.log(user.adress);
// console.log(user.adress.ksa);
// console.log(user.adress.egypt);
// console.log(user.adress.egypt.two);
// console.log(user.checkAv());





// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... object function 79 .................


//  let  user = {

//     name: "saber",
//     age : 23,
//     country : "syria",
//     salary : 1000,
//     currency : "USD",
//     id : 1,
//     skills : ["html", "css", "js", "react", "nodejs"],

//     sayHello : function(){

//         return `hello ${user.name} your age is ${this.age} and your country is ${this.country} and your salary is ${this.salary} and your currency is ${this.currency} and your id is ${this.id} and your skills are ${this.skills[0]}`;
//     }
//  }


//  console.log (user.name);
//  console.log (user.age);
//  console.log (user.country);

//  console.log ("#######################################");
//  console.log (user.sayHello());











// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... reduce function 76 .................


// let alis = document.querySelectorAll("ul li");
// let aldiv = document.querySelectorAll(" .content div ");


//     alis.forEach(function(ele){

//         ele.onclick = function(){

//             alis.forEach(function(ele){

//                 ele.classList.remove("active");
//             })

//             this.classList.add("active");

//             aldiv.forEach(function(ele){

//                 ele.style.display = "none";
//             })
//         }
//     })




// .........................................................

// let alis = document.querySelectorAll("ul li");

// alis.forEach(function(ele){

//     ele.onclick = function(){

//         this.classList.add("active");
//     }
// })


// ...............................................................

// let alliss = document.querySelectorAll("ul li");


// alliss.forEach(function(el){

//     el.onclick = function(){

//         this.style.color = "red";
//     }
// })













// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... reduce function 76 .................


// let removechars = ["e","@","@","l","z","@","@","e","r","@","o"]

// let theWord = removechars.filter(function(ele) {


//     return  !ele.startsWith("@") ;

// }) .reduce(function(acc, current) {

//     return acc + current ;

// }) 

// console.log(theWord);




// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... filter function 73 .................

// ##1
// let frinds = ["Ahmed","sameh","sayed","asma","amgad","israa"];



// let lstfriend = frinds.filter(function(ele) {

//     return  ele.startsWith("a") || ele.startsWith("A") ;

// });
// console.log(lstfriend);



// ##2
// let Numbers = [11,20,2,5,17,30];

//  let evenNum = Numbers.filter(function(ele) {

//     return ele % 2 === 0 ;

//  });

//   console.log(evenNum);


// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... map function 72 .................







// ##1

// let swappingCases = "elZERo";


// let swap = swappingCases.split("").map(function(ele) {

//     return ele === ele.toUpperCase() ? ele.toLowerCase() : ele.toUpperCase();

// }).join("")

// console.log(swap);





// ##2  

// let invertNumbers = [1,-10,-20,15,100,-30];


// let invNum = invertNumbers.map(function(ele) {

//     return ele === - ele ? ele : - ele ;
      //  // return - ele ;
// })

// console.log(invNum);





// ##3

// let ignoreboolens = "Elz123r4o";


// let ign = ignoreboolens.split("").map(function(ele) {


//     return isNaN(parseInt(ele)) ? ele : "" ;


// }).join("")

// console.log(ign);







// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... nested function 66 .................

//  function print() {
//     return 10 ;
//  }




//  let print = function () {
//     return 10 ;
//  }

//  let print = () => 10 ;





//  let print = function (name) {
//     return name ;
//  }

// let print = name => name;




//  let print = function (price1,price2) {
//     return price1 + price2 ;
//  }

// let print = (price1,price2) => price1 + price2 ;


//  console.log(print(200, 250));



// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... nested function 65 .................

// function saymessage(fname,lname) {

// let message = "hello";

//     function concatmessg() {

//         function getfullname() {

//             return `${fname} ${lname} ` ;
//         }

//         return ` ${message} ${getfullname()}` ;
//     }

//     return concatmessg() ;

// }

//  console.log(saymessage("saber" , "abdallh"));




// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... Anonymous function 64 .................

// function sayHello(name,AGE) {

//     console.log(`hello saber`);
// }

// document.getElementById("show1").onclick = sayHello;



// document.getElementById("show2").onclick = function () {

//     console.log("hahahaaay");
// }



// let calculater = function(num1,num2) {

//     return num1 + num2;
// }

// console.log(calculater(10,20))



// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... function 63.................

// function paramiters(a,b,c) {



//     if ( (typeof a == "string") && (typeof b == "number") ) {

//         if ( c === true ) {
//             document.write(` <div>`);
//                 document.write(`hello ${a}  your age is ${b}  you are avaliable for hire`);
//             document.write(` </div>`);
            
//         } else {
            
//             document.write(` <div>`)
//                 document.write(`hello ${a}  your age is ${b}  you are not avaliable `);
//             document.write(` </div>`)
//         }
//     }

//     if ( (typeof (b) === "string") && (typeof (c) === "number") ) {

//         if ( a === true ) {
//             document.write(` <div>`)
//                 document.write(`hello ${b}  your age is ${c}  you are avaliable for hire`);
//             document.write(` </div>`)
//         } else {
//             document.write(` <div>`)
//                 document.write(`hello ${b}  your age is ${c}  you are not avaliable `);
//             document.write(` </div>`)
//         }
//     }


//     if ( (typeof (c) === "string") && (typeof (a) === "number"))  {

//         if ( b === true ) {
//             document.write(` </div>`)
//                 document.write(`hello ${c}  your age is ${a}  you are avaliable for hire`);
//             document.write(` </div>`)
//         } else {
//             document.write(` </div>`)
//                 document.write(`hello ${c}  your age is ${a}  you are not avaliable `);
//             document.write(` </div>`)
//         }
//     }

//     if ( (typeof (b) === "string") && (typeof (a) === "number"))  {

//         if ( c === true ) {
//             document.write(` </div>`)
//                 document.write(`hello ${b}  your age is ${a}  you are avaliable for hire`);
//             document.write(` </div>`)
//         } else {
//             document.write(` </div>`)
//                 document.write(`hello ${b}  your age is ${a}  you are not avaliable `);
//             document.write(` </div>`)
//         }
//     }


//     if ( (typeof (c) === "string") && (typeof (b) === "number"))  {

//         if ( a === true ) {
//             document.write(` </div>`)
//                 document.write(`hello ${c}  your age is ${b}  you are avaliable for hire`);
//             document.write(` </div>`)
//         } else {
//             document.write(` </div>`)
//                 document.write(`hello ${c}  your age is ${b}  you are not avaliable `);
//             document.write(` </div>`)
//         }
//     }

// }

// paramiters("osama",38,false);
// paramiters(25,"omar",false);
// paramiters(true,38,"osama");
// paramiters(false,"osama",38);





// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... function 62.................

// function infoPerson(name="unknown", age="unknown", phone="unknown", show="yes" ,...skil) {

//     document.write(`<div>`);

//         document.write(`<p> the name is ${name} </P>`);
//         document.write(`<p> the age is ${age} </P>`);
//         document.write(`<p> the numperphone  is ${phone} </P>`);

//         if ( show === "yes") {

//             if ( skil.length > 0) {
//                 document.write(`<h2> the skils  : ${skil.join(" | ")} </h2>`)
                
//             } else {
//                 document.write(`<h2> the skils  : no skils </h2>`)
//             }

//         } 

//         else {
//             document.write(` <h2> the skil is hiden </h2>`)
//         }

//     document.write(`</div>`);
// }

// infoPerson("saber", 25,"778879456","yes" );







// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... function 61.................

// function calc(...numbers) {

//     let result = 0;

//     for (let i = 0; i < numbers.length; i++) {

//         if (numbers[i] === 60 ) {

//             continue;
//         }

//         result += numbers[i];
//     }

//     return result ;
// }

//     console.log(calc(10,20,30,40,50,60)) ;











// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... function 60.................


// function sayhellow( username = "unknown", age= "20" )  {

// #1
    // if (username === undefined) {

    //     username = "unknown";
    // }

    // if ( age  === undefined) {

    //     age = "unknown";
  
    // }

// #2
    // username = username || "unknown";
    // age = age || "unknown";

    // return 'hellow ' + username + ' your age is ' + age ;

// }

// console.log(sayhellow( ));









// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... function 59.................




// function genrateyear(start, end) {

//     for (let i = start; i <= end; i++) {
//         if ( i === 15) {
//             return 'Interruptting';
//         } 
//         console.log(i);
//     }
// }
//   genrateyear(10,20);



// function calc(num1,num2) {

//     if (num1 < 30) {

//         num1+=30;
//     } else {
//         num1-=10
//     }
//     return num1 + num2 ;
// }

// let result = calc(400,100);
// console.log(result);







// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
// ............... function 57 .................

// function genrateyear(start, end, exlude) {

//     for (let i = start; i <= end; i++) {

//         if ( i === exlude) {
//             continue;

//         } else {
//             console.log(i);
//         }
//     }
// }
//   genrateyear(2001,2026,2019);






// function sayHello(username, age) {

// if (age > 20) {

//     console.log("hello mr " + username + " your age is " + age); 
// } else {

//     console.log( username + " is young");
// }

// }
// sayHello("Saber",20);
// sayHello("omar",25);
// sayHello("saleh",40);
// sayHello("ali",35);
// sayHello("khaled",60);





// function sayHello(username) {
// console.log("hello msr " + username);
// }
// sayHello("Saber");
// sayHello("omar");
// sayHello("saleh");
// sayHello("ali");
// sayHello("khaled");




// function sayHello() {
// console.log("hello function");
// }
// sayHello();




// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


// let device = ["labtop", "Mouse", "keyboard", "screen"];
// let index = 0 ;

// while ( index < device.length) {

//     if (device[index] === "Mouse") {
//     index += 1;
//     } else {
//        console.log(device[index]);
//        index += 1; 
//     }
// }



// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


// let device = ["labtop", "Mouse", "keyboard", "screen"];
// let color = ["red", "blue", "yellow"];


 
// mainLoop: for (i = 0; i < device.length; i++) {
//    console.log("# " + device[i]);

//     nestedLoop: for (j = 0; j < color.length; j++) {

//       if (color[j] === "blue") {
//           break mainLoop;
          
//       }
//       console.log("- " + color[j]);
//    }

// }
 



// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


// let device = ["labtop", "Mouse", "keyboard", "screen"];
// let color = ["red", "blue", "yellow"];
// let modals = ["2020", "2012", "2026"];

// for (let i=0; i<device.length; i++) {
//   console.log("#".repeat(15));
//   console.log("# " + device[i]);
//   console.log("#".repeat(15));
//   console.log("the colors: ");

//   for (let j = 0; j < color.length; j++ ) {
//     console.log("- " + color[j]);
//   }

//   console.log("the modals: ");

//   for (let k = 0; k < modals.length; k++ ) {

//     console.log("- " + modals[k]);
//   }
// }


// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


//  let myFriends= ["samer","osama","mohammed","omoory", "ibrahim",1,2 ] ;
//  let name0nly = [];

//   for ( let i = 0; i < myFriends.length; i++) {
//     if (typeof myFriends[i] === "String") {
//         name0nly.push(myFriends[i]);
//     }
//   }
//   console.log(name0nly);





//  let myFriends = ["samer" , "osama" , "mohammed" , "omoory" , "ibrahim" , ["sameh" , "khaled" ,"gamal"],  ["khlood" , "slooom" ,"salih"]] ;


// for ( i = 0; i <= myFriends.length  ; i++) {

//     console.log(myFriends[i])
// }




// for ( let i = 0 ; i <= 11 ; i++) {

//         console.log(i) ;
// }






// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


                        // array  (40)  رقم الحلقة


    // let myFriends = ["samer" , "osama" , "mohammed" , "omoory" , "ibrahim" , ["sameh" , "khaled" ,"gamal"],  ["khlood" , "slooom" ,"salih"]] ;

    // console.log("hello " + myFriends[1])
    // console.log("hello " + myFriends[4])

    // console.log("hello " + myFriends[1] [3]);
    // console.log("hello " + myFriends[5] [2]);


    // // console.log( myFriends);
    // myFriends [3] = "ammar";
    // myFriends [4] = "shmookh";
    // myFriends [5][1] = "fatima";
    // myFriends [myFriends.length - 1] = "saber";   // طريقة الوصول الى العنصر الأخير بطريقة ديناميكيه 
    // myFriends [0] = ["ali" , "fahad"];
    // console.log( myFriends);








// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


                        // chalenges  (39)  رقم الحلقة

    //.................. #1 ........................                    

// let job = "it";
// let salary = 0;


// switch (job) {

//     case "manager" :
//         salary = 8000 ;
//         console.log(salary);
//         break;

//     case "it" :
//     case "support" :
//         salary = 6000 ;
//         console.log(salary);
//         break;

//     case "developer" :
//     case "designer" : 
//         salary = 7000 ;
//         console.log(salary); 
//         break;          

//     default :
//         salary = 4000 ;
//         console.log(salary)   
//         break;

// }



    //................... #2  ....................

// let holidays = 4 ;
// let money = 0 ;


// if ( holidays === 0 ) {

//     money = 5000 ;
//     console.log("My money is " + money);

// } else if ( holidays === 1 || holidays === 2  ) {

//     money = 3000 ;
//     console.log("My money is " + money);

// } else if ( holidays === 3 ) {

//     money = 2000 ;
//     console.log("My money is " + money);

// } else if ( holidays === 4 ) {

//     money = 1000 ;
//     console.log("My money is " + money);

// } else if ( holidays === 5 ) {

//     money = 50;
//     console.log("My money is " + money);

// } else  {

//     money = 0 ;
//     console.log("My money is " + money);
// }









// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


// let day = 1;

// switch (day) {

//     case 1 :
//     case 5 :
//     console.log("sturday");
//     break;

//     case 2 : 
//     console.log("sunday");
//     break;

//     case 3 : 
//     console.log("monday");
//     break;

//     case 4 : 
//     console.log("tuseday");
//     break;
    


//     case 6 : 
//     console.log("wenesday");
//     break;

//     default : 
//     console.log("unknown");


// }
    



        // '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''
                // nulish Coalescing


        // let theName = "sabreen";
        // let theGender = "female";
        // let Age = 30;
        // let price = 0;
        
        // console.log('the price is: ' + (price || "free") ) ;        //in:  false , undefined , null
        // console.log('the price is: ' + (price  ?? "free") ) ;        //in:  false 




        // '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''

        // let theName = "sabreen";
        // let theGender = "female";
        // let Age = 30;


        // theGender === "male" ? console.log("mr: " + theName) :  console.log ("mrs: " + theName) 


        // let result = theGender === "female" ? ("mr: " + theName) :  ("mrs: " + theName)  ;
        // document.write(result);

        // console.log("hello " + (theGender === "female" ? ("mr: " + theName) :  ("mrs: " + theName)) );


        // Age < 20 ? console.log("20") : Age > 20 && Age < 60 ? console.log("  the age larg than 20 and les than 60 ") : Age > 60 ? console.log("age large than 60") : console.log("unknown")

        // '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''




        // let price = 100;
        // let discount = false;
        // let discountAmount = 30;
        // let country = "syria";
        // let student = "NON";

        // if (discount === true  &&  country === "syria" && price > 80 ) {

        //     price -= discountAmount + 50;

        // } else if ( country === "egybt" || country === "oman"  ) {
            
        //         price -= discountAmount + 10;

        // } else if ( country === "syria" ) {

                
        //         if ( student === true) {
        //             price -= discountAmount + 20;

        //         } else if ( student === false) {

        //             price -= discountAmount + 10;

        //         } else {

        //             price = "NoDiscount"
        //         }

        // }else {

        //     price -= 10
        // }

        // console.log(price);


        // '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''




        // let theName = "sabreen";
        // let theGender = "male";
        // let theAge = "30";


        // if (theGender=== "male") {

        //     console.log('mr: ' + theName ', the age is: ' + theAge )   ;
        // } else {

        //     console.log('mrs: '+ theName);
        // }

        // '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


        // console.log( 10== "10" && 10 > 80  && 10 > 90 ) ;
        // console.log( 10== "10" || 10 > 80  || 10 > 90 ) ;