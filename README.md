El archivo README deberá incluir:
1. Nombre del proyecto.
Biblioteca de Personajes Rick and Morty.

2. API utilizada.
Se usó la API de Rick and Morty para sacar la información de ahi, esta que se nos dio en el PDF de proyecto final.

3. Descripción general.
Es una aplicación web utilizando HTML5, CSS3, JavaScript y Fetch API para realizar peticiones HTTP. Esta aplicación saca todo de la API de Rick and Morty para obtener la información de los personajes y ya me permite enseñarla en la interfaz.

Su función es:
1.- Obtener listado de personajes.
2.- Buscar personajes por nombre.
3.- Obtener detalles de un personaje.

La información que se nos muestra es:
* Imagen
* Nombre
* Estado
* Especie
* Origen

4. Capturas de pantalla.
* Aqui se ve la pantalla principal de la aplicación.
![pantallaInicio](image.png)

* Aqui se ve como se ve el resultado al buscar un personaje por su nombre, en este caso "Beth"
![pantallaBusquedaBeth](image-1.png)

* Aqui como se pedia, mostrar el mensaje amigable cuando ocurria un error de busqueda.
![pantallaMeensajeAmigable](image-2.png)

5. Explicación de las peticiones realizadas.
Aqui en mi parte del proyecto se me sugieren 3 peticiones, obtener el listado de personajes, buscar personajes por nombre y obtener detalles de un personaje.

* Para obtener los personajes se realiza automaticamente al cargar la página con: 

fetch(`https://rickandmortyapi.com/api/character?page=${pagina}`)

Esto saca los personajes disponibles en las páginas de la API para mostrarlos en la interfaz.

* Para buscar personajes por nombre se ejecuta cuando se presiona el botón Buscar con:

fetch(url + "/?name=" + nombre)

Dando como ejemplo:
https://rickandmortyapi.com/api/character/?name=Beth

Esto se nos da, la url de la API se une con el /?name= y al final con el nombre que queremos buscar del personaje, esto generando la URL de busqueda con el mismo nombre de los personajes.

* Ya para obtener los datos de un personaje como su imagen, nombre, estado, especie y origen, se ocupa la información obtenida de la API para convertiarla a JSON con:

respuesta.json()

Esto despues hace un recorrido por los resultados con:

datos.results.forEach()

Obteniendo los datos que se nos pide  como imagen, nombre, estado, especie y origen, teniendo listo todo para mostrar toda la información al usuario.

6. Instrucciones de ejecución.
Solo se ocupa un navegador web, en este caso yo ocupe Google Chrome, de ahi tener el Visual Studio Code para el código.

Solo se abre la carpeta del proyecto "PROTECTORICKMORTYISASU" en su VSC, agarrando las carpetas index.html, css y js para que no falle en ningun, de ahi solo se recomienda ya en el index.html picar la combinación de teclas "Alt + L + O" y se abre directamente la aplicación web.

Hecho por Angel Isaias López Suazo, de Octavo Semestre de la Facultad de Matematicas.