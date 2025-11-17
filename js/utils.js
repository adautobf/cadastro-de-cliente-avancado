export const incluirCliente = (clienteRecebido, clientesAdicionados) => {
    fetch("https://crudcrud.com/api/c4d1b7ac52d94bed81684b19954cb238/clientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: clienteRecebido.nome,
            email: clienteRecebido.email
        })
    })
        .then(resposta => resposta.json())
        .then((cliente) => {
            const item = document.createElement("li");
            item.id = cliente._id;
            //item.innerHTML = `${cliente.nome} - ${cliente.email}<button id="del" type="submit" onclick="deletarCliente('${cliente._id}')">X</button>`
            item.innerHTML = `${cliente.nome} - ${cliente.email}<button class="btn-delete" id="del" type="submit">X</button>`
            clientesAdicionados.appendChild(item);
        })
}

export const consultarClientes = (clientesAdicionados) => {
    fetch("https://crudcrud.com/api/c4d1b7ac52d94bed81684b19954cb238/clientes")
        .then(resposta => resposta.json())
        .then((listaDeClientes) => {

            listaDeClientes.forEach(cliente => {
                const item = document.createElement("li");
                item.id = cliente._id;
                //item.innerHTML = `${cliente.nome} - ${cliente.email}<button id="del" type="submit" onclick="deletarCliente('${cliente._id}')">X</button>`
                item.innerHTML = `${cliente.nome} - ${cliente.email}<button class="btn-delete" id="del" type="submit">X</button>`
                clientesAdicionados.appendChild(item);
            });
        })
}

export function deletarCliente(id) {
    fetch(`https://crudcrud.com/api/c4d1b7ac52d94bed81684b19954cb238/clientes/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ _id: id })
    })
        .then(resposta => {
            if (resposta.ok) {
                alert("Cliente deletado com sucesso!");
            }
        })
}