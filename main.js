document.addEventListener("DOMContentLoaded",function(){
     names_and_passwords = {
        "joao" : "12345678",
        "todo" : "ola12345"
     }
     function isFilled(inputValue){
        console.log(inputValue)
        if (inputValue == '' || !inputValue){
            return false
        }
        return true
     }
     function passwordWithEight (password){
        if (password.length < 7){
            writeDebugMsg("Senha muito curta",false)
            return false
        }
        return true
     }
     function alertingUsers(){
        console.log(isFilled(emailInput.value),isFilled(passwordInput))
        if(!isFilled(emailInput.value)){
            writeDebugMsg("Digite o email",false)
            return false
        }
        else if(!isFilled(passwordInput.value)){
            writeDebugMsg("Digite a senha",false)
            return false
        }
        return true
     }

    testPassword = document.getElementById("testpassword")
    emailInput = document.getElementById("emailInput")
    passwordInput = document.getElementById("passwordInput")
    debugMsg = document.getElementById("debugMsgContainer")
    writeDebugMsg = (text,correct) => {
        divclass = correct? "correct" : "error"
        div = `<div class="${divclass} debugmsg"><p>${text}</p></div>`
        debugMsg.innerHTML = div
    } 
    
    console.log(debugMsg)
    form = document.getElementById("login--form")
    form.addEventListener("submit",(e)=>{
        e.preventDefault()
        console.log(emailInput.value + passwordInput.value)
        let password = passwordInput.value
        let email = emailInput.value
        if(names_and_passwords[email] == password){
            debugMsg.classList.remove("hidden")
            console.log("here")
            writeDebugMsg("Logado com sucesso!",true)
        }
        else{
            debugMsg.classList.remove("hidden")
            if (alertingUsers()){
                if(passwordWithEight(password)){
                    writeDebugMsg("Senha/Usuario incorreta(o)",false)
                }
            }
        }
        
    })


})