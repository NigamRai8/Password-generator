const passwordOutput = document.getElementById("passwordOutput")
const copyButton = document.getElementById("copyButton")
const gererateButton = document.getElementById("generateButton")
const lengthValue = document.getElementById("lengthValue")
const lengthRange = document.getElementById("lengthRange")
const options = document.querySelectorAll(".option")
const message = document.querySelector("#message")

function generatePassword(){
    let characters =""
    if(options[0].checked){
        characters += 
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    }

    if(options[1].checked){
        characters += "0123456789"
    }

    if(options[2].checked){
        characters += "!@#$%^&*(){}[]||\?/<>";
    }

    if(characters === ""){
        passwordOutput.textContent = "select an option"
        message.textContent = "choose at least one character type."
        return
    }

    let newPassword = '';
    const randomValue = new Uint32Array(Number(lengthRange.
    value))
    crypto.getRandomValues(randomValue)

    for(let i =0; i< randomValue.length; i++){
        newPassword += characters[randomValue[i] % characters.length]
    }

    passwordOutput.textContent = newPassword
    message.textContent = "";

}

function copypassword(){
    if(passwordOutput.textContent === "Select an option")
    return;

    navigator.clipboard
    .writeText(passwordOutput.textContent)
    .then(()=>(message.textContent = "password copied!"))
    .catch(()=>(message.textContent = "copy is not available"))

}

lengthRange.addEventListener("input",()=>{
    lengthValue.textContent = lengthRange.value;
    generatePassword()
})

options.forEach((option)=>{
    option.addEventListener("change",generatePassword)
})

copyButton.addEventListener("click",copypassword)
gererateButton.addEventListener("click",generatePassword)

generatePassword()