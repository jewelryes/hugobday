stevePhoto = document.getElementById("stevePhoto");
myBody = document.getElementById("myBody");
steveContainerGreeting = document.getElementById("steveGreeting");
greetingBtn = document.getElementById("greetingButton");
birthdayVideo = document.getElementById("birthdayVideo");
comeText = document.getElementById("comeText");
secondText = document.getElementById("secondText");
age = document.getElementById("age");
submitButton = document.getElementById("submitButton");
lastText = document.getElementById("lastText");

greetingBtn.addEventListener('click', ()=>{
myBody.style.backgroundColor="black";
stevePhoto.src="steve2.png";
greetingBtn.style.backgroundColor="black";
greetingBtn.style.color="red";
greetingBtn.style.border="2px solid white";
greetingBtn.textContent="Happy, Birthday!";
birthdayVideo.hidden = false;
comeText.textContent = "It's also my birthday! come watch my birthday party :)"; 
comeText.style.color="white";
secondText.hidden = false;
age.hidden = false;
submitButton.hidden = false;
});

submitButton.onclick = function(){
    lastText.textContent = "Waow you are already a big boy! Your age is now " + age.value + " years old!";
}   
