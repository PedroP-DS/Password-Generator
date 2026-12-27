const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


let generetaPasswordsEl1 = document.getElementById("passwordGenerated1")
let generetaPasswordsEl2 = document.getElementById("passwordGenerated2")


function generatePassword() {

    generetaPasswordsEl1.textContent = ""
    generetaPasswordsEl2.textContent = ""

   for (let i = 0; i < 12; i++) {
        let randomPassword1 = Math.floor(Math.random() * characters.length)
        let randomPassword2 = Math.floor(Math.random() * characters.length)


        generetaPasswordsEl1.textContent += characters[randomPassword1]

        generetaPasswordsEl2.textContent += characters[randomPassword2]
   }
}

