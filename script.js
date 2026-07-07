//Escenario vacio
const escena = new THREE.Scene();
//colocamos la camara
const camara = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camara.position.z = 15; //se aleja hacia atras
//motor que dibuja el 3d
const proyector = new THREE.WebGLRenderer({ antialias: true });
//tamanio completo de la pantalla
proyector.setSize(window.innerWidth, window.innerHeight);
//Metemos el div en el proyector
const contenedor = document.getElementById("space-tortuga");
contenedor.appendChild(proyector.domElement);
//para las frases
const proyectorTexto = new THREE.CSS2DRenderer();
proyectorTexto.setSize(window.innerWidth, window.innerHeight);
proyectorTexto.domElement.style.position = "absolute";
proyectorTexto.domElement.style.top = "0px";
contenedor.appendChild(proyectorTexto.domElement);
//LUNA
//4 es el tamanio, y los numeros 32 hacen que se vea redonda
const formaLuna = new THREE.SphereGeometry(4, 32, 32);
//la pintamos de color gris
//const materialLuna = new THREE.MeshBasicMaterial({color:0xdddddd});
// 1. Cargamos el motor de texturas de Three.js
const cargadorTexturas = new THREE.TextureLoader();

// 2. Traemos una foto real de la superficie de la Luna
const texturaLuna = cargadorTexturas.load(
  "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg"
);

// 3. Le aplicamos la foto al material
const materialLuna = new THREE.MeshStandardMaterial({
  map: texturaLuna, // <-- Aquí le decimos que use la foto como mapa de color
  roughness: 0.9
});
//juntamos forma y color para crear la luna
const luna = new THREE.Mesh(formaLuna, materialLuna);
//Metemos la luna dentro
escena.add(luna);
// 1. Conectamos la cámara con el mouse y la pantalla
const controles = new THREE.OrbitControls(camara, proyectorTexto.domElement);

// 2. Le damos un efecto "suave" (inercia) para que se mueva como en el espacio real
controles.enableDamping = true;
controles.dampingFactor = 0.05;
//le decimos al proyector que dibuje la escena
//proyector.render(escena,camara);

// Lista de frases que quieras poner (puedes cambiarlas o agregar más)
const misFrases = [
  "Te amo💕",
  "De aqui hasta la luna 🌙",
  "A pasitos de tortuga🐢",
  "Un millon de vueltitas♾️",
  "De ida de regreso❤️",
  "Eres mi persona favorita😍",
  "El amor de mi vida💘",
  "Mi niñita chiquita💘😍",
  "You and me, forever ever💏",
  "Te amo infinitamente♾️",
  "Mi lugar seguro💘",
  "Eres mi universo🥰",
  "Mi familia💏",
  "Mi complemento😽",
  "Coincidir❣️",
  "Hacernos bien❤️‍🩹",
  "Nuestro destino💕",
  "Mi mundo entero🌏🐢",
  "Perfecta💗",
  "Hermosa🥰",
  "Bella💕",
  "Universo de amor💫",
  "Siempre tu🤍",
  "Somos un para siempre💕",
  "Enamorarme de ti😻",
  "Amarte locamente❤️‍🔥",
  "Besarte💘",
  "Darte cariño❤️‍🩹",
  "Darte paz🤍",
  "Quererte💌",
  "Hacer todo juntos💞",
  "Juntos hasta viejitos👫",
  "Como pasas🥰",
  "Mi cielo💗",
  "Lo mejor de mi vida😘",
  "11:11💫",
  "EQYTQAT💘",
  "Emochaaa😍",
  "Mi princesita🛐",
  "Miaaaaaaa🙈",
  "Loquito por ti❣️",
  "Lo más lindo que existe💘",
  "mi universo",
  "Te amooooooo muchooo❤️"
];

// Función para sembrar las frases en coordenadas 3D aleatorias
misFrases.forEach((texto) => {
  const div = document.createElement("div");
  div.className = "frase-espacial";
  div.textContent = texto;

  const etiqueta = new THREE.CSS2DObject(div);

  // Las esparcimos en un radio alrededor de la Luna
  etiqueta.position.x = (Math.random() - 0.5) * 50;
  etiqueta.position.y = (Math.random() - 0.5) * 50;
  etiqueta.position.z = (Math.random() - 0.5) * 50;

  escena.add(etiqueta);
});

//Creamos la funcion para animar el espacio
function animar() {
  //creamos un bucle para que se repita
  requestAnimationFrame(animar);
  //hacemos que la luna gire un poco en cada foto
  luna.rotation.y += 0.005;
  // Hace que el campo de estrellas gire muy despacio en el eje Y
  campoEstrellas.rotation.y += 0.0009;
  //le pedimos al proyector que redibuje la escena con el cambio de rotacion
  controles.update();
  //renderizador normal
  proyector.render(escena, camara);
  //renderizador para las frases
  proyectorTexto.render(escena, camara);
}
// Creamos una luz blanca e intensa
const luzSol = new THREE.DirectionalLight(0xffffff, 1.5);

// La posicionamos arriba y a la izquierda para que cree sombras bonitas
luzSol.position.set(5, 5, 5);

// Metemos la luz al escenario
escena.add(luzSol);
// 1. Creamos los contenedores para las estrellas
const geometriaEstrellas = new THREE.BufferGeometry();
const totalEstrellas = 3000; // ¡Dos mil estrellas en el espacio!
const posiciones = new Float32Array(totalEstrellas * 3); // Guardará las coordenadas X, Y, Z de cada estrella

// 2. Llenamos el espacio con posiciones aleatorias
for (let i = 0; i < totalEstrellas * 3; i++) {
  // Crea números aleatorios entre -500 y 500 para esparcir las estrellas por todos lados
  posiciones[i] = (Math.random() - 0.5) * 1000;
}

// Le pasamos esas posiciones a la geometría
geometriaEstrellas.setAttribute(
  "position",
  new THREE.BufferAttribute(posiciones, 3)
);

// 3. Diseñamos cómo se verán las estrellas (puntos blancos pequeños)
const materialEstrellas = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.5, // Tamaño de cada estrellita
  transparent: true,
  opacity: 0.8
});

// 4. Creamos el campo de estrellas final y lo metemos a la escena
const campoEstrellas = new THREE.Points(geometriaEstrellas, materialEstrellas);
escena.add(campoEstrellas);
//enecendemos la ainmacion
animar(); // Detecta cuando la ventana cambia de tamaño y ajusta el 3D al instante
window.addEventListener("resize", () => {
  // 1. Actualiza el tamaño del proyector
  proyector.setSize(window.innerWidth, window.innerHeight);

  // 2. Actualiza la perspectiva de la cámara para que la Luna no se vea aplastada
  camara.aspect = window.innerWidth / window.innerHeight;
  camara.updateProjectionMatrix();
});