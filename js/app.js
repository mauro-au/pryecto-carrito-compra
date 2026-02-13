// Selectores de elementos
const carrito = document.querySelector('#carrito');
const contenedorCarrito = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.querySelector('#vaciar-carrito');
const listaCursos = document.querySelector('#lista-cursos');
let cartItems = [];


const limpiarHTML = () => {
  // forma lenta
  // contenedorCarrito.innerHTML = '';

  // Mejor alternativa mas rápida
  while (contenedorCarrito.firstChild) {
    contenedorCarrito.removeChild(contenedorCarrito.firstChild)
  }
}

const carritoHTML = () => {
  limpiarHTML()

  cartItems.forEach(curso => {
    const { imagen, titulo, precio, cantidad, id } = curso

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <img src='${imagen}' width=100>
      </td>
      <td>${titulo}</td>
      <td>${precio}</td>
      <td>${cantidad}</td>
      <td>
        <a href="#" class="borrar-curso" data-id="${id}">X</a>
      </td>
    `
    contenedorCarrito.appendChild(row)
  })
}

const eliminarCurso = (e) => {
  if (e.target.classList.contains('borrar-curso')) {
    const cursoId = e.target.getAttribute('data-id');
    cartItems = cartItems.filter(curso => curso.id !== cursoId)

    carritoHTML()
  }
}

const leerDatosCurso = (curso) => {
  // console.log(curso)
  const infoCurso = {
    imagen: curso.querySelector('.imagen-curso').src,
    titulo: curso.querySelector('.info-card h4').textContent,
    precio: curso.querySelector('.precio span').textContent,
    id: curso.querySelector('a').getAttribute('data-id'),
    cantidad: 1,
  }

  const existe = cartItems.some(curso => curso.id === infoCurso.id);

  if (existe) {
    // Actualizar la cantidad
    const cursos = cartItems.map(curso => {
      if (curso.id === infoCurso.id) {
        curso.cantidad++;
        return curso;
      } else {
        return curso;
      }
    });
    cartItems = [...cursos];
  } else {
    cartItems = [...cartItems, infoCurso];
  }

  carritoHTML()
}

const agregarCurso = (e) => {
  e.preventDefault()
  if (e.target.classList.contains('agregar-carrito')) {
    const cursoSeleccionado = e.target.parentElement.parentElement
    leerDatosCurso(cursoSeleccionado)
  }
}

const cargarEventListeners = () => {
  // Cuando agregas un curso presionando "Agregar al carrito"
  listaCursos.addEventListener('click', agregarCurso);

  // Elimina cursos del carrito
  carrito.addEventListener('click', eliminarCurso);

  vaciarCarritoBtn.addEventListener('click', () => {
    cartItems = [];

    limpiarHTML()
  })
}

cargarEventListeners()
