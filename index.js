function realizarlogin (){
    const email = document.getElementById("email").value
    const senha = document.getElementById("senha").value

if (email === "" || senha === ""){
alert("Por favor preencha o campo");
return;

}

if(senha.length<8){
alert("sua senha deve ter no minimo 8 caracteres")
}

window.location.href = "telaprincipal.html";

}

