document.getElementById('admissionForm').addEventListener('click',function(e){
    e.preventDefault();


const name = document.getElementById('sname').value.trim();
const age = parseInt(document.getElementById('sage').value);
const jamb = parseInt(document.getElementById('jambscore').value);
const result = document.getElementById('result')

if(!name || isNaN(age) || isNaN(jamb)){
    result.className = "result error";
    result.innerHTML = " Please fill in all filled with valid information";
    result.style.display = "block";
    return;
}

if(jamb < 0|| jamb > 400 ) {
    result.className = "result error";
    result.innerHTML = "invalid JAMB score. Please enter a value between 0 and 400";
    result.style.display = "block"
    return;
}

let subject = "";
let isSuccess = "false";
let message = "";


if (age < 16){
    success = false;
    message = `<strong>Name:</strong>${name}<br>
               <strong>Age:</strong>${age}<br>
               <strong>Jambscore:</strong>${jamb}<br>
               <strong>Status:</strong> You are too young for admission.`;
} else{
    
    if( jamb >= 250){
        subject = "Medicine";
        isSuccess = true;
    }else if(jamb >= 220){
        subject = "Computer Science";
        isSuccess = true
    }else if( jamb >= 180){
        subject = "Mass Communication";
        isSuccess = true;
    }else{
        subject = "Not admitted";
        isSuccess = false;
    }

    if(isSuccess){
        message = `<strong>Name:</strong> ${name}<br>
                   <strong>Age:</strong> ${age}<br>
                   <strong>JAMB:</strong> ${jamb}<br>
                   <strong>Status:</strong> Admitted into ${subject}`;

     }else{
         message = `<strong>Name:</strong> ${name}<br>
                   <strong>Age:</strong> ${age}<br>
                   <strong>JAMB:</strong> ${jamb}<br>
                   <strong>Status:</strong> Not admitted(JAMB score below cut-off mark).`;
        }
    }
    
    result.className = `resultb ${isSuccess ? 'succes' : 'error'}`;
    result.innerHTML = message;
    result.style.display = "block";

});