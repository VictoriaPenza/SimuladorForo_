function crearPublicacion() { 
    const nombre = document.getElementById("nombre").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (!nombre || !texto) {
        alert("Por favor completa todos los campos");
        return;
    }

    const contenedor = document.createElement("div");
    contenedor.className = "publicacion";

    contenedor.innerHTML = `
        <h3>${nombre}</h3>
        <p>${texto}</p>
        <div class="acciones">
          <button onclick="darLike(this)">👍 Like <span>0</span></button>
          <button onclick="mostrarComentario(this)">💬 Comentar</button>
        </div>
        <div class="comentarios"></div>
      `;

    document.getElementById("foro").prepend(contenedor);

    document.getElementById("nombre").value = "";
    document.getElementById("texto").value = "";
}

function darLike(boton) {
    let span = boton.querySelector("span");
    span.textContent = parseInt(span.textContent) + 1;
}

function mostrarComentario(boton) {
    const comentariosDiv = boton.parentElement.nextElementSibling;

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Escribe un comentario...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";

    enviar.onclick = () => {
        if (input.value.trim() !== "") {
            const comentario = document.createElement("div");
            comentario.className = "comentario";
            comentario.textContent = input.value;
            comentariosDiv.appendChild(comentario);
            input.remove();
            enviar.remove();
        }
    };

    comentariosDiv.appendChild(input);
    comentariosDiv.appendChild(enviar);
}