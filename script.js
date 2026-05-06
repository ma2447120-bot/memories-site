function checkPassword(){
let pass = document.getElementById('password').value;
if(pass === "our-memory"){
document.getElementById('lock-screen').style.display="none";
document.getElementById('app').classList.remove("hidden");
}else{
document.getElementById('error').innerText="كلمة المرور غلط";
}
}
