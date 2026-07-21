// API Base URL
const API_URL = "http://localhost:3000";

// DOM Elements
const animalForm = document.getElementById("animalForm");
const nomeInput = document.getElementById("nome");
const especieInput = document.getElementById("especie");
const idadeInput = document.getElementById("idade");
const statusInput = document.getElementById("status");
const animalsList = document.getElementById("animalsList");
const loadingSpinner = document.getElementById("loading");
const mensagemDiv = document.getElementById("mensagem");

// Load animals on page load
document.addEventListener("DOMContentLoaded", loadAnimais);

// Form submit handler
animalForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  await salvarAnimal();
});

// Load all animals from API
async function loadAnimais() {
  try {
    showLoading(true);
    const response = await fetch(`${API_URL}/animais`, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const animais = await response.json();
    renderAnimais(animais);
    showLoading(false);
  } catch (error) {
    console.error("Erro ao carregar animais:", error);
    showMensagem("Erro ao carregar animais: " + error.message, "error");
    showLoading(false);
  }
}

// Render animals list
function renderAnimais(animais) {
  animalsList.innerHTML = "";
  
  if (animais.length === 0) {
    animalsList.innerHTML = '<p class="vazio">Nenhum animal cadastrado</p>';
    return;
  }
  
  animais.forEach((animal) => {
    const animalDiv = document.createElement("div");
    animalDiv.className = "animal-card";
    animalDiv.innerHTML = `
      <div class="animal-info">
        <h3>${animal.nome}</h3>
        <p><strong>Espécie:</strong> ${animal.especie}</p>
        <p><strong>Idade:</strong> ${animal.idade} anos</p>
        <p><strong>Status de Saúde:</strong> <span class="status ${animal.status_saude?.toLowerCase()}">${animal.status_saude || "N/A"}</span></p>
      </div>
      <div class="animal-actions">
        <button class="btn-edit" onclick="editarAnimal(${animal.id}, '${animal.nome}', '${animal.especie}', ${animal.idade}, '${animal.status_saude}')">Editar</button>
        <button class="btn-delete" onclick="deletarAnimal(${animal.id})">Deletar</button>
      </div>
    `;
    animalsList.appendChild(animalDiv);
  });
}

// Save new animal
async function salvarAnimal() {
  const nome = nomeInput.value.trim();
  const especie = especieInput.value.trim();
  const idade = parseInt(idadeInput.value);
  const status_saude = statusInput.value;
  
  if (!nome || !especie || !idade) {
    showMensagem("Preencha todos os campos obrigatórios", "error");
    return;
  }
  
  if (idade < 0) {
    showMensagem("A idade deve ser maior que 0", "error");
    return;
  }
  
  try {
    showLoading(true);
    const response = await fetch(`${API_URL}/animais`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome,
        especie,
        idade,
        status_saude,
      }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao criar animal");
    }
    
    const novoAnimal = await response.json();
    showMensagem(`Animal "${novoAnimal.nome}" adicionado com sucesso!`, "success");
    animalForm.reset();
    loadAnimais();
  } catch (error) {
    console.error("Erro ao salvar animal:", error);
    showMensagem("Erro ao salvar animal: " + error.message, "error");
  } finally {
    showLoading(false);
  }
}

// Edit animal
function editarAnimal(id, nome, especie, idade, status_saude) {
  nomeInput.value = nome;
  especieInput.value = especie;
  idadeInput.value = idade;
  statusInput.value = status_saude;
  
  const btnSubmit = animalForm.querySelector("button[type='submit']");
  btnSubmit.textContent = "Atualizar Animal";
  btnSubmit.onclick = async (e) => {
    e.preventDefault();
    await atualizarAnimal(id);
  };
  
  // Scroll to form
  animalForm.scrollIntoView({ behavior: "smooth" });
}

// Update animal
async function atualizarAnimal(id) {
  const nome = nomeInput.value.trim();
  const especie = especieInput.value.trim();
  const idade = parseInt(idadeInput.value);
  const status_saude = statusInput.value;
  
  if (!nome || !especie || !idade) {
    showMensagem("Preencha todos os campos obrigatórios", "error");
    return;
  }
  
  try {
    showLoading(true);
    const response = await fetch(`${API_URL}/animais/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome,
        especie,
        idade,
        status_saude,
      }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao atualizar animal");
    }
    
    const animalAtualizado = await response.json();
    showMensagem(`Animal "${animalAtualizado.nome}" atualizado com sucesso!`, "success");
    animalForm.reset();
    const btnSubmit = animalForm.querySelector("button[type='submit']");
    btnSubmit.textContent = "Adicionar Animal";
    btnSubmit.onclick = null;
    loadAnimais();
  } catch (error) {
    console.error("Erro ao atualizar animal:", error);
    showMensagem("Erro ao atualizar animal: " + error.message, "error");
  } finally {
    showLoading(false);
  }
}

// Delete animal
async function deletarAnimal(id) {
  if (!confirm("Tem certeza que deseja deletar este animal?")) {
    return;
  }
  
  try {
    showLoading(true);
    const response = await fetch(`${API_URL}/animais/${id}`, {
      method: "DELETE",
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao deletar animal");
    }
    
    const resultado = await response.json();
    showMensagem(resultado.mensagem || "Animal deletado com sucesso!", "success");
    loadAnimais();
  } catch (error) {
    console.error("Erro ao deletar animal:", error);
    showMensagem("Erro ao deletar animal: " + error.message, "error");
  } finally {
    showLoading(false);
  }
}

// Show/hide loading spinner
function showLoading(show) {
  loadingSpinner.style.display = show ? "flex" : "none";
}

// Show message
function showMensagem(mensagem, tipo) {
  mensagemDiv.textContent = mensagem;
  mensagemDiv.className = `mensagem ${tipo}`;
  mensagemDiv.style.display = "block";
  
  setTimeout(() => {
    mensagemDiv.style.display = "none";
  }, 5000);
}

// Ping button
function funcaoPing() {
  fetch(`${API_URL}/animais`, {
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  })
    .then((response) => {
      if (response.ok) {
        showMensagem("✅ Conexão com servidor OK!", "success");
      } else {
        showMensagem("❌ Erro na conexão com servidor: " + response.status, "error");
      }
    })
    .catch((error) => {
      showMensagem("❌ Não conseguiu conectar ao servidor", "error");
      console.error("Erro:", error);
    });
}
