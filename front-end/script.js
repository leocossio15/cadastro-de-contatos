const apiUrl = "http://localhost:8080/api/contatos"; // URL da API
const contactForm = document.getElementById("contactForm");
const contactsTable = document.getElementById("contactsTable").getElementsByTagName("tbody")[0];

document.addEventListener("DOMContentLoaded", () => {
  loadContacts(); // Carrega os contatos ao carregar a página
  contactForm.addEventListener("submit", handleFormSubmit); // Lida com o envio do formulário
});

function loadContacts() {
  fetch(apiUrl)
    .then((response) => response.json())
    .then((contacts) => {
      contactsTable.innerHTML = "";
      contacts.forEach((contact) => {
        const row = contactsTable.insertRow();
        row.innerHTML = `
          <td>${contact.nome}</td>
          <td>${contact.telefone}</td>
          <td>${contact.email}</td>
          <td>${contact.endereco}</td>
          <td>
            <button onclick="editContact(${contact.id})">Editar</button>
            <button onclick="deleteContact(${contact.id})">Excluir</button>
          </td>
        `;
      });
    })
    .catch((error) => console.error("Erro ao carregar contatos:", error));
}

function handleFormSubmit(event) {
  event.preventDefault();

  const contactId = document.getElementById("contactId").value;
  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;
  const email = document.getElementById("email").value;
  const endereco = document.getElementById("endereco").value;
  const contact = { nome, telefone, email, endereco };

  // Envia dados para a API
  if (contactId) {
    fetch(`${apiUrl}/${contactId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    })
      .then((response) => {
        if (response.ok) {
          alert("Contato atualizado com sucesso!");
          loadContacts();
          cancelEdit();
        }
      })
      .catch((error) => console.error("Erro ao atualizar contato:", error));
  } else {
    fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    })
      .then((response) => {
        if (response.ok) {
          alert("Contato adicionado com sucesso!");
          loadContacts();
          contactForm.reset();
        }
      })
      .catch((error) => console.error("Erro ao adicionar contato:", error));
  }
}

function deleteContact(id) {
  fetch(`${apiUrl}/${id}`, { method: "DELETE" })
    .then((response) => {
      if (response.ok) {
        alert("Contato excluído com sucesso!");
        loadContacts();
      }
    })
    .catch((error) => console.error("Erro ao excluir contato:", error));
}

function editContact(id) {
  window.location.href = `editar.html?id=${id}`;
}
