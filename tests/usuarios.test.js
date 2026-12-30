
const BASE_URL = 'https://serverest.dev';

// Dados utilizados nos testes
const timestamp = Date.now();

const novoUsuario = {
  nome: 'Hora do QA',
  email: `horadoqa${timestamp}@qa.com.br`,
  password: '1q2w3e4r',
  administrador: 'true'
};

const usuarioAtualizado = {
  nome: 'Hora do QA Atualizado',
  email: `horadoqa.atualizado${timestamp}@qa.com.br`,
  password: '4r3e2w1q',
  administrador: 'true'
};

let usuarioId;

// CRUD - Testes de API com Jest e Fetch

describe('CRUD de Usuários - ServeRest', () => {

  test('GET - Verifica se a API retorna status 200', async () => {
    const response = await fetch('https://serverest.dev/usuarios');
    expect(response.status).toBe(200);
});

  // CREATE - Cadastrar usuário
  test('POST - Deve cadastrar um novo usuário e retornar status 201', async () => {

    const response = await fetch(`${BASE_URL}/usuarios`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(novoUsuario)
    });

    const responseData = await response.json();

    expect(response.status).toBe(201);
    expect(responseData.message).toBe('Cadastro realizado com sucesso');
    expect(responseData._id).toBeDefined();

    usuarioId = responseData._id;

    console.log('Usuário cadastrado:', usuarioId);
  });


  // READ - Listar todos os usuários
  test('GET - Deve listar todos os usuários e retornar status 200', async () => {

    const response = await fetch(`${BASE_URL}/usuarios`);

    const responseData = await response.json();

    expect(response.status).toBe(200);
    expect(responseData.usuarios).toBeDefined();
    expect(Array.isArray(responseData.usuarios)).toBe(true);

    expect(
      responseData.usuarios.some(
        usuario => usuario._id === usuarioId
      )
    ).toBe(true);

  });


  // READ - Consultar usuário pelo ID
  test('GET - Deve consultar um usuário pelo ID e retornar status 200', async () => {

    const response = await fetch(
      `${BASE_URL}/usuarios/${usuarioId}`
    );

    const responseData = await response.json();

    expect(response.status).toBe(200);
    expect(responseData._id).toBe(usuarioId);
    expect(responseData.nome).toBe(novoUsuario.nome);
    expect(responseData.email).toBe(novoUsuario.email);

  });


  // UPDATE - Atualizar usuário
  test('PUT - Deve atualizar os dados do usuário e retornar status 200', async () => {

    const response = await fetch(
      `${BASE_URL}/usuarios/${usuarioId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(usuarioAtualizado)
      }
    );

    const responseData = await response.json();

    expect(response.status).toBe(200);
    expect(responseData.message).toBe('Registro alterado com sucesso');

  });


  // READ - Validar atualização
  test('GET - Deve validar os dados atualizados e retornar status 200', async () => {

    const response = await fetch(
      `${BASE_URL}/usuarios/${usuarioId}`
    );

    const responseData = await response.json();

    expect(response.status).toBe(200);
    expect(responseData.nome).toBe(usuarioAtualizado.nome);
    expect(responseData.email).toBe(usuarioAtualizado.email);

  });


  // DELETE - Excluir usuário
  test('DELETE - Deve excluir o usuário cadastrado e retornar status 200', async () => {

    const response = await fetch(
      `${BASE_URL}/usuarios/${usuarioId}`,
      {
        method: 'DELETE'
      }
    );

    const responseData = await response.json();

    expect(response.status).toBe(200);
    expect(responseData.message).toBe('Registro excluído com sucesso');

  });


  // READ - Validar exclusão
  test('GET - Deve retornar erro ao consultar usuário excluído e retornar status 400', async () => {

    const response = await fetch(
      `${BASE_URL}/usuarios/${usuarioId}`
    );

    expect(response.status).toBe(400);

  });

});
