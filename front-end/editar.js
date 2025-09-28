const apiUrl = "http://localhost:8080/api/contatos"; // URL da API

document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const contactId = urlParams.get("id");

    if (contactId) {
        fetch(`${apiUrl}/${contactId}`) // Carrega dados do contato para edição
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Erro ao carregar contato: ${response.statusText}`);
                }
                return response.json();
            })
            // Preenche os campos com os dados do contato
            .then((contact) => {
                document.getElementById("contactId").value = contact.id;
                document.getElementById("nome").value = contact.nome;
                document.getElementById("telefone").value = contact.telefone;
                document.getElementById("email").value = contact.email;
                document.getElementById("endereco").value = contact.endereco;
            })
            .catch((error) => {
                console.error("Erro ao carregar contato para edição:", error);
                alert("Não foi possível carregar as informações do contato. Verifique a conexão com a API.");
            });
    } else {
        alert("Contato não encontrado. Verifique se o ID está correto.");
    }

    const editContactForm = document.getElementById("editContactForm");
    editContactForm.addEventListener("submit", handleEditFormSubmit);
});

function handleEditFormSubmit(event) {
    event.preventDefault();

    const contactId = document.getElementById("contactId").value;
    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const email = document.getElementById("email").value;
    const endereco = document.getElementById("endereco").value;

    const contact = { nome, telefone, email, endereco };

    fetch(`${apiUrl}/${contactId}`, { 
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
    })
    .then((response) => {
        if (response.ok) {
            alert("Contato atualizado com sucesso!");
            window.location.href = "index.html";
        } else {
            return response.text().then((text) => {
                alert(`Erro ao atualizar contato: ${text}`);
            });
        }
    })
    .catch((error) => {
        console.error("Erro ao atualizar contato:", error);
        alert("Erro ao tentar salvar as alterações. Verifique a conexão com a API.");
    });
}
