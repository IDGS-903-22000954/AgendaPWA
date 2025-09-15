window.onload = () => {
  const db = new Dexie("AgendaContactos");
  db.version(1).stores({ contactos: '++id, nombre, telefono, correo' });

  const form = document.querySelector(".cuestionario");
  const tableBody = document.querySelector(".tableBody");
  const searchInput = document.querySelector('#searchInput');

  const renderContacts = (contactos) => {
    tableBody.innerHTML = contactos
      .map(contacto => `
        <tr>
          <th>${contacto.nombre}</th>
          <th>${contacto.telefono}</th>
          <th>${contacto.correo}</th>
          <th>
            <button class="btn btn-danger" onclick="deleteContact(event, ${contacto.id})">Eliminar</button>
          </th>
        </tr>
      `)
      .join("");
  };

  const getAll = async () => {
    const allContacts = await db.contactos.reverse().toArray();
    renderContacts(allContacts);
  };

  const deleteContact = async (event, id) => {
    await db.contactos.delete(id);
    await getAll();
  };

  form.onsubmit = async (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const correo = document.getElementById("correo").value;

    if (!nombre || !telefono || !correo) {
      alert("Por favor completa todos los campos.");
      return;
    }

    await db.contactos.add({ nombre, telefono, correo });
    await getAll();
    preguntas();
    form.reset();
  };

  searchInput.addEventListener('input', async () => {
    const query = searchInput.value.toLowerCase();
    const allContacts = await db.contactos.toArray();

    const filtered = allContacts.filter(contacto =>
      contacto.nombre.toLowerCase().includes(query) ||
      contacto.telefono.toLowerCase().includes(query) ||
      contacto.correo.toLowerCase().includes(query)
    );

    renderContacts(filtered);
  });

  window.preguntas = () => {
    const formulario = document.querySelector(".cuestionario");
    formulario.style.display = (formulario.style.display === 'none' || formulario.style.display === '')
      ? 'block'
      : 'none';
    formulario.reset();
  };

  getAll();
};