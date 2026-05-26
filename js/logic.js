let userName = "";

function startApp(){

    userName = document.getElementById("nameInput").value;

    if(userName === ""){
        alert("Ingresa tu nombre");
        return;
    }

    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");

    const chat = document.getElementById("chat");

    chat.innerHTML += `
        <div class="message azumi">
            👋 Hola ${userName}. Bienvenido a Azumi.
        </div>
    `;

    setTimeout(() => {

        chat.innerHTML += `
            <div class="message azumi">
                Tus gastos hormiga pueden convertirse en ahorro.
            </div>
        `;

    }, 1000);

    setTimeout(() => {

        chat.innerHTML += `
            <div class="message azumi">
                ¿Qué te gustaría hacer hoy?
            </div>
        `;

    }, 2000);

}

function depositCoins(){

    const chat = document.getElementById("chat");

    chat.innerHTML += `
        <div class="message user">
            Depositar monedas
        </div>
    `;

    setTimeout(() => {

        chat.innerHTML += `
            <div class="message azumi">
                🪙 Monedas recibidas correctamente.
                <br><br>
                +$0.50 agregado a tu cuenta.
            </div>
        `;

    }, 800);

}

function showInvestments(){

    const chat = document.getElementById("chat");

    chat.innerHTML += `
        <div class="message user">
            Ver inversiones
        </div>
    `;

    setTimeout(() => {

        chat.innerHTML += `
            <div class="message azumi">
                📈 Puedes invertir en:
                <br><br>
                • Fondos indexados
                <br>
                • Acciones
                <br>
                • Trading
            </div>
        `;

    }, 800);

}

function showHealth(){

    const chat = document.getElementById("chat");

    chat.innerHTML += `
        <div class="message user">
            Salud financiera
        </div>
    `;

    setTimeout(() => {

        chat.innerHTML += `
            <div class="message azumi">
                💚 Tu salud financiera es estable.
            </div>
        `;

    }, 800);

}