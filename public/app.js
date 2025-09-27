// app.js - Cliente (fetch) para /api/products
const API_URL = "/api/products";

// Elementos
const tableBody = document.getElementById("product-table");
const form = document.getElementById("product-form");
const productIdInput = document.getElementById("product-id");
const formTitle = document.getElementById("form-title");
const modeBadge = document.getElementById("mode-badge");
const cancelBtn = document.getElementById("cancel-edit");
const msgBox = document.getElementById("msg");
const refreshBtn = document.getElementById("refresh-btn");

// Mostrar mensaje
function showMsg(text, type = "success", timeout = 3000) {
  msgBox.innerHTML = `<div class="alert alert-${type} alert-sm" role="alert">${text}</div>`;
  if (timeout) setTimeout(() => (msgBox.innerHTML = ""), timeout);
}

// Manejo de errores simple
function handleError(err) {
  console.error(err);
  showMsg("Ocurrió un error. Revisa la consola.", "danger");
}

// Cargar productos y renderizar tabla
async function loadProducts() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al obtener productos");
    const products = await res.json();

    tableBody.innerHTML = "";
    products.forEach((p, index) => {
      tableBody.innerHTML += `
        <tr>
          <td>${index + 1}</td>
          <td>${escapeHtml(p.name)}</td>
          <td>$${Number(p.precio).toFixed(2)}</td>
          <td>${p.stock}</td>
          <td>${
            p.imagen
              ? `<img src="${escapeHtml(p.imagen)}" alt="${escapeHtml(
                  p.name
                )}" class="product-img">`
              : "—"
          }</td>
          <td>
            <button class="btn btn-warning btn-sm btn-compact" onclick="editProduct(${
              p.id
            })">Editar</button>
            <button class="btn btn-danger btn-sm btn-compact" onclick="deleteProduct(${
              p.id
            })">Eliminar</button>
          </td>
        </tr>
      `;
    });

    if (products.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">No hay productos</td></tr>`;
    }
  } catch (err) {
    handleError(err);
  }
}

// Escapar HTML (previene inyección simple cuando mostramos strings)
function escapeHtml(str = "") {
  if (typeof str !== "string") return str;
  return str.replace(
    /[&<>"']/g,
    (m) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[m])
  );
}

// Crear o actualizar producto
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    name: document.getElementById("name").value.trim(),
    precio: document.getElementById("precio").value,
    stock: document.getElementById("stock").value,
    imagen: document.getElementById("imagen").value.trim(),
  };

  // Validaciones básicas
  if (!payload.name || payload.precio === "" || payload.stock === "") {
    showMsg("Completa nombre, precio y stock.", "warning");
    return;
  }

  const id = productIdInput.value;

  try {
    if (id) {
      // Update
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Error actualizando");
      showMsg("Producto actualizado correctamente.");
    } else {
      // Create
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Error creando producto");
      showMsg("Producto agregado correctamente.");
    }

    // Reiniciar formulario y recargar lista
    resetForm();
    loadProducts();
  } catch (err) {
    handleError(err);
  }
});

// Eliminar producto
async function deleteProduct(id) {
  if (!confirm("¿Eliminar este producto?")) return;
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error eliminando");
    showMsg("Producto eliminado.");
    loadProducts();
  } catch (err) {
    handleError(err);
  }
}

// Editar: obtener por id y llenar formulario
async function editProduct(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("No se encontró el producto");
    const p = await res.json();

    productIdInput.value = p.id;
    document.getElementById("name").value = p.name || "";
    document.getElementById("precio").value = p.precio || "";
    document.getElementById("stock").value = p.stock || "";
    document.getElementById("imagen").value = p.imagen || "";

    formTitle.textContent = "Editar Producto";
    modeBadge.textContent = "Editar";
    modeBadge.className = "badge bg-warning text-dark";
    cancelBtn.style.display = "inline-block";

    // Scroll al formulario
    document
      .querySelector("#product-form")
      .scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    handleError(err);
  }
}

// Cancelar edición
cancelBtn.addEventListener("click", () => {
  resetForm();
});

// Reset del formulario a modo Crear
function resetForm() {
  form.reset();
  productIdInput.value = "";
  formTitle.textContent = "Agregar Producto";
  modeBadge.textContent = "Crear";
  modeBadge.className = "badge bg-secondary";
  cancelBtn.style.display = "none";
}

// Refrescar
refreshBtn.addEventListener("click", () => loadProducts());

// Inicializar
loadProducts();

// Hacer funciones accesibles desde botones inline (onclick)
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
