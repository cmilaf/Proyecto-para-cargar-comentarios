const btnCargar = document.getElementById("btnCargar");
const slcUsuarios = document.getElementById("slc-usuarios");
const divPostsUsuarios = document.getElementById("div-posts-usuarios");

btnCargar.addEventListener("click", async () => {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const usuarios = await res.json();
        
        let options = '<option value="">Seleccione un usuario</option>';
        usuarios.forEach(u => {
            options += `<option value="${u.id}">${u.name}</option>`;
        });
        slcUsuarios.innerHTML = options;

        btnCargar.textContent = "Usuarios Listos";
        btnCargar.classList.replace('btn-primary', 'btn-secondary');
        btnCargar.disabled = true;
    } catch (e) {
        console.error("Error:", e);
    }
});

slcUsuarios.addEventListener("change", async () => {
    const userId = slcUsuarios.value;
    divPostsUsuarios.innerHTML = "";
    if (!userId) return;

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    const posts = await res.json();

    // card de bootstrap
    divPostsUsuarios.innerHTML = posts.map(post => `
        <div class="col-12 mb-4">
            <div class="card text-bg-info">
                <div class="card-header bg-dark text-white">${post.id}</div>
                <div class="card-body">
                    <h5 class="card-title text-capitalize">${post.title}</h5>
                    <p class="card-text">${post.body}</p>
                    <div class="d-flex gap-2 border-top pt-3">
                        <button class="btn btn-pastel-green btn-sm" onclick="verComments(${post.id})">Ver comentarios</button>
                        <button class="btn btn-pastel-red btn-sm" onclick="ocultarComments(${post.id})">Ocultar</button>
                    </div>
                    <div id="comm${post.id}" class="comment-box shadow-sm"></div>
                </div>
            </div>
        </div>
    `).join('');
});

// funciones para eventos onclick
window.verComments = async (postId) => {
    const contenedor = document.getElementById(`comm${postId}`);
    contenedor.style.display = "block";
    contenedor.innerHTML = "<small>Cargando comentarios</small>";

    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        const comments = await res.json();

        let html = "<strong>Comentarios:</strong><hr>";
        comments.forEach(c => {
            html += `
                <div class="mb-2 border-bottom pb-1">
                    <small class="text-primary d-block fw-bold">${c.email}</small>
                    <span class="small">${c.body}</span>
                </div>`;
        });
        contenedor.innerHTML = html;
    } catch (e) {
        contenedor.innerHTML = "<small class='text-danger'>Error al cargar</small>";
    }
};

window.ocultarComments = (postId) => {
    document.getElementById(`comm${postId}`).style.display = "none";
};
//boton dinamico para que tenga algo relacionado a cada publicación