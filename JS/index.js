let signupName = document.getElementById("signupName");

let signupEmail = document.getElementById("signupEmail");

let signupPassword = document.getElementById("signupPassword");

let signupBtn = document.getElementById("signupBtn");

let existAlert = document.getElementById("exist");

let signinEmail = document.getElementById("signinEmail");

let signinPassword = document.getElementById("signinPassword");

let loginBtn = document.getElementById("loginBtn");

let incorrectAlert = document.getElementById("incorrect");

let inputsNone = document.getElementById('inputsNone')

let usersList = [];

if (localStorage.getItem("users") != null) {

    usersList = JSON.parse(localStorage.getItem("users"));

}

function signUp() {

    if (validation(signupName, 'msgName') &&

        validation(signupEmail, 'msgEmail') &&

        validation(signupPassword, 'msgPassword')) {

        let emailFound = false;

        for (let i = 0; i < usersList.length; i++) {

            if (usersList[i].email == signupEmail.value) {

                emailFound = true;

                break;

            }
        }

        if (emailFound) {

            existAlert.classList.remove('d-none');

        } else {

            existAlert.classList.add('d-none');

            let user = {

                name: signupName.value,

                email: signupEmail.value,

                password: signupPassword.value

            };

            usersList.push(user);

            localStorage.setItem("users", JSON.stringify(usersList));

            signupBtn.setAttribute('href','./index.html')

            inputsNone.classList.add('d-none')

        }
    }
}

if (loginBtn != null) {

    loginBtn.addEventListener('click', function () {

        login();

    });
}

function login() {

    let email = signinEmail.value;

    let password = signinPassword.value;

    let userFound = false;

    for (let i = 0; i < usersList.length; i++) {

        if (usersList[i].email == email && usersList[i].password == password) {

            userFound = true;

            localStorage.setItem("currentUser", usersList[i].name);

            loginBtn.setAttribute('href','./Home.html')

            break;

        }
    }

    if (!userFound) {

        incorrectAlert.classList.remove('d-none');

    }
}

function validation(element, msgId) {

    let text = element.value;

    let regex = {

        msgName: /^[a-zA-Z]{3,20}$/,

        msgEmail: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

        msgPassword: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/

    };

    let msg = document.getElementById(msgId);

    if (regex[msgId].test(text) == true) {

        if (msg != null) {

            msg.classList.add('d-none');

        }

        element.classList.remove('is-invalid');

        element.classList.add('is-valid');

        inputsNone.classList.add('d-none')

        return true;

    } else {

        if (msg != null) {

            msg.classList.remove('d-none');

        }

        element.classList.add('is-invalid');

        element.classList.remove('is-valid');

        inputsNone.classList.remove('d-none')

        return false;
        
    }
}