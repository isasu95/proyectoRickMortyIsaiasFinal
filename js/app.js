const url = "https://rickandmortyapi.com/api/character";

console.log("APP CARGADA");

const resultado =
document.getElementById("cajaPersonajes");

mostrar();

document.getElementById("botonBusqueda")
.addEventListener("click", buscar);

function mostrar(){

    let pagina = 1;

    while(pagina <= 42){

        fetch(`https://rickandmortyapi.com/api/character?page=${pagina}`)

        .then(respuesta => respuesta.json())

        .then(datos => {

            datos.results.forEach(personaje => {

                resultado.innerHTML += `
                    <div class="card">
                    
                    <img src="${personaje.image}">

                    <h3>${personaje.name}</h3>

                    <p>${personaje.status}</p>

                    <p>${personaje.species}</p>

                    <p>${personaje.origin.name}</p>

                    </div>
                `;
            });

        });

        pagina++;
    }
}

function buscar(){

    let nombre =
    document.getElementById("searchInput").value;
    
    fetch(url + "/?name=" + nombre)

.then(respuesta => respuesta.json())

.then(datos => {

    resultado.innerHTML = "";

    datos.results.forEach(personaje => {

        resultado.innerHTML += `

        <div class="card">

            <img src="${personaje.image}">

            <h3>${personaje.name}</h3>

            <p>${personaje.status}</p>

            <p>${personaje.species}</p>

            <p>${personaje.origin.name}</p>

        </div>

        `;
    });

})

.catch(() => {

    resultado.innerHTML =
    "<h2>Un mensaje amigable</h2>";

});
}