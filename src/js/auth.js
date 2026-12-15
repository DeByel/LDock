const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const passwordConfirmation = document.getElementById("password-confirmation");

form.addEventListener("submit", (Event) => {
  Event.preventDefault();
  checkForm();
});


function errorInput(input, message) {
  const formItem = input.parentElement;
  const textMessage = formItem.querySelector("span")
  textMessage.innerText = message;
  formItem.className = "form-content error"
  
}
  

function checkInputUsername() {
  const usernameValue = username.value;
  const UsernameRegex = /^[1-9]\d*$/

  if (usernameValue === "") {
    errorInput(username, "Nome Obrigatorio");
  } 

  else if (usernameValue.length < 3) {
        errorInput(username, "Seu nome não tem menos de 3 letras")
  }

  else if (UsernameRegex.test(usernameValue)) {
    errorInput(username, "Nome invalido")
  }

  else {
    const formItem = username.parentElement;
    formItem.className = "form-content"
  }
}

form.addEventListener("input", () => {

  if (username.parentElement.classList.contains("error")) {
    checkInputUsername();
  }

});

function checkInputEmail() {
    const emailValue  = email.value;
    const emailRegex = /^(?![0-9]+@)(?![^\s@]+\.(?:com|net|org|br|io|gov|edu)\b@)[^\s@]+@(?![0-9]+\.)[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
      errorInput(email, "email Obrigatorio")
    }

    else if (!emailRegex.test(emailValue)) {
      errorInput(email, "Formato do E-mail é invalido")
    }

    else {
      const formItem = email.parentElement;
      formItem.className = "form-content"
    }

}

form.addEventListener("input", () => {
  
  if (email.parentElement.classList.contains("error")) {
    checkInputEmail();
  }

});


form.addEventListener("input", () => {

  if (passwordConfirmation.parentElement.classList.contains("error")) {
    checkInputPasswordConfimation()
  }
  
});

function checkForm() {
  checkInputUsername();
  checkInputPassword();
  checkInputEmail();
  checkInputPasswordConfimation();

  const formItems =form.querySelectorAll(".form-content")
  const isValid = [...formItems].every((item) => {
    return item.className === "form-content"
  });

  if (isValid) {

    window.open ('valid.html','_blank', 'noopener, noreferrer')
  }

}
  