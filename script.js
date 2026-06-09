function data(){

    let a = document.getElementById("n1").value.trim();
    let b = document.getElementById("n2").value.trim();
    let c = document.getElementById("n3").value;
    let d = document.getElementById("n4").value;

    if(a=="" || b=="" || c=="" || d==""){
        alert("All fields are mandatory");
        return false;
    }

    if(!/^[0-9]{10}$/.test(b)){
        alert("Enter a valid 10 digit mobile number");
        return false;
    }

    if(c.length < 8){
        alert("Password must be at least 8 characters");
        return false;
    }

    if(c !== d){
        alert("Passwords do not match");
        return false;
    }

    alert("Registration Successful!");
    return true;
}