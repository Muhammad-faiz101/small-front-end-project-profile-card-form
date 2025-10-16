document.addEventListener("DOMContentLoaded",function(){
    document.querySelector("form").onsubmit= (form)=>{
        form.preventDefault();
    if (formValidation())
    {   
        if(profileCard())
        {
           document.getElementById("profileCard").classList.add("animate");
        }
        
    }
   }  
   document.querySelector("#themeToggle").onclick=()=>{
    document.body.classList.toggle("dark");
   }
    document.getElementById("card_style_btn").onclick= ()=>{
    document.getElementById("profileCard").classList.toggle("cardStyle");
    }
    // image animation
    document.getElementById("img_anim_btn").onclick=()=>{
        document.getElementById("img").classList.toggle("move");
    }
   
   

});
function profileCard()
{
    let inputs=document.querySelectorAll(".input_fields");
    let name=inputs[0].value;
    let email=inputs[1].value;
    let age=inputs[2].value;
    let url=inputs[3].value;
    document.querySelector("#name").innerHTML=name;
    document.querySelector("#email").innerHTML=email;
    document.querySelector("#age").innerHTML=age;
    document.querySelector("#img").src=url;
    return true;
}
// form validation
function formValidation()
{
    
       
        let inputs=document.querySelectorAll(".input_fields");

        for(let i=0;i<4;i++)
        {
           if(inputs[i].value==="")
            {
                alert("Fill all required information");
                return false;
            } 
        }
        let email=inputs[1].value;
        let age=inputs[2].value;
        let url=inputs[3].value;     

        if(!email.includes("@")||!email.includes("."))
        {
            alert("Enter a valid email")      
            return false
        }
        if(age<18)
        {
            alert("You must be atleast 18 years old")
            return false;
        }
        if(!url.endsWith(".jpg") && !url.endsWith(".png"))
        {
            alert("Your picture should be in .jpg or .png format")
            return false;
        }
   
    return true;
}
