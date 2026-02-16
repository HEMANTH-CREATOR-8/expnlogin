const u=document.getElementById("user");
const p=document.getElementById("pass");
const btn=document.getElementById("loginbtn");
const signlogbtn=document.getElementById("signupbtn");
//for signup page
const su=document.getElementById("snuser");
const sp=document.getElementById("snpass");
const srp=document.getElementById("snrepass");
const sbtn=document.getElementById("signupbtn1");
if(sbtn){
    sbtn.addEventListener("click",()=>{
        if(su.value && sp.value && srp.value){
            if(sp.value === srp.value && su.value!=""){
                alert("Sign-up successful");
                localStorage.setItem("username",su.value);
                localStorage.setItem("password",sp.value);
                window.location.replace("index.html");
            }
            else if(su.value==""){
                alert("Username is empty");
            }
            else{
                alert("Passwords do not match");
            }
        }
        else{
            alert("Please fill all fields");
        }
    });
}
if(btn){
    btn.addEventListener("click",()=>{
        const storedUsername = localStorage.getItem("username");
        const storedPassword = localStorage.getItem("password");
        if(!u.value || !p.value){
            alert("Please enter both username and password");
        }
        else if(!storedUsername){
            alert("No user found. Please sign up first.");
        }
        else if(u.value==""){
            alert("please enter username");
        } 
        else if(u.value==storedUsername && p.value==storedPassword){
            alert("Login successful");
            window.location.replace("home.html");
        }
        else{
            alert("Login failed");
        }
    });
}
if(signlogbtn){
    signlogbtn.addEventListener("click",()=>{
        window.location.href="signup.html";
    });
}