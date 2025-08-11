const categorias = ["MiniCross", "Junior", "Senior", "Veteranos"];
let participantes = JSON.parse(localStorage.getItem("participantes")) || [];

function determinarCategoria(edad) {
  if (edad >= 5 && edad <= 10) return categorias[0];
  if (edad >= 11 && edad <= 15) return categorias[1];
  if (edad >= 16 && edad <= 35) return categorias[2];
  if (edad > 35) return categorias[3];
  return "No apto para participar";
}

function mostrarResultado(participante, categoria) {
  const resultado = document.getElementById("resultado");
  resultado.style.display = "block";
  if (categoria === "No apto para participar") {
    resultado.innerHTML = `<p>Lo sentimos ${participante.nombre}, no cumplís con la edad mínima para participar.</p>`;
  } else {
    resultado.innerHTML = `
      <p><strong>¡Inscripción confirmada!</strong></p>
      <p>Nombre: ${participante.nombre}</p>
      <p>Edad: ${participante.edad}</p>
      <p>Categoría: ${categoria}</p>
    `;
  }
}

function actualizarListaParticipantes() {
  const lista = document.getElementById("listaParticipantes");
  lista.innerHTML = "";
  participantes.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.nombre} (${p.edad} años) - Categoría: ${p.categoria}`;
    lista.appendChild(li);
  });
}

document.getElementById("formularioInscripcion").addEventListener("submit", function (e) {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const edad = parseInt(document.getElementById("edad").value);

  if (!nombre || isNaN(edad)) return;

  const categoria = determinarCategoria(edad);
  const participante = { nombre, edad, categoria };

  if (categoria !== "No apto para participar") {
    participantes.push(participante);
    localStorage.setItem("participantes", JSON.stringify(participantes));
    actualizarListaParticipantes();
  }

  mostrarResultado(participante, categoria);
  this.reset();
});

actualizarListaParticipantes();
