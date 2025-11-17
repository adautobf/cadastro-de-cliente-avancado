import { Cliente } from "./classes.js";
import { incluirCliente, deletarCliente, consultarClientes } from "./utils.js";

const clientes = document.getElementById("listaClientes");

//POST
document.getElementById("add").addEventListener("click", () => {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const clienteRecebido = new Cliente(nome, email);

    incluirCliente(clienteRecebido, clientes);
})

//GET
consultarClientes(clientes);

//Atualização do formulário
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    formulario.reset();
})

//DEL
clientes.addEventListener("click", (evento) => {
    evento.preventDefault();

    if (evento.target.classList.contains("btn-delete")) {
        const li = evento.target.closest("li");

        console.log(li);

        deletarCliente(li.id);

        li.remove();
    }
})