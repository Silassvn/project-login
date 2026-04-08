// --- FUNÇÃO DE CADASTRO ---
function cadastrar() {
    let user = document.getElementById("new-user").value;
    let senha = document.getElementById("new-senha").value;
    let idade = document.getElementById("new-idade").value;
    let codigo = document.getElementById("new-codigo").value;
    let mensagem = document.getElementById("mensagem-cadastro");

   
    if (user === "" || senha === "" || idade === "" || codigo === "") {
        mensagem.innerText = "Preencha os campos";
        mensagem.style.color = "orange";
        return; 
    } 

    
    if (idade < 18) {
        mensagem.innerText = "Para fazer seu Cadastro você precisa ser maior de idade";
        mensagem.style.color = "red";
        return; 
    }

    
    localStorage.setItem("userCadastrado", user);
    localStorage.setItem("senhaCadastrada", senha);
    localStorage.setItem("idadeCadastrada", idade);
    localStorage.setItem("codigoCadastrado", codigo);

    mensagem.innerText = "Cadastro realizado com sucesso!";
    mensagem.style.color = "green";
    
    setTimeout(() => { window.location.href = "index.html"; }, 1000);
}

// --- FUNÇÃO DE LOGIN ---
function login() {
    let userDigitado = document.getElementById("user").value;
    let senhaDigitada = document.getElementById("senha").value;
    let campoMensagem = document.getElementById("menssagem");

    let userSalvo = localStorage.getItem("userCadastrado");
    let senhaSalva = localStorage.getItem("senhaCadastrada");

    if (userDigitado === userSalvo && senhaDigitada === senhaSalva) {
        campoMensagem.innerText = "Login realizado com sucesso!";
        campoMensagem.style.color = "green";
    } else {
        campoMensagem.innerText = "Usuário ou senha incorretos.";
        campoMensagem.style.color = "red";
    }
}

// --- FUNÇÃO DE RESET (VERIFICAÇÃO) ---
function reset() {
    let nomeReset = document.getElementById("nome-reset").value;
    let idadeReset = document.getElementById("idade-reset").value;
    let senhaAntiga = document.getElementById("senha-antiga").value;
    let seguranca = document.getElementById("seguranca").value;
    let mensagemReset = document.getElementById("msg-reset");

    // Pega os dados salvos
    let userSalvo = localStorage.getItem("userCadastrado");
    let senhaSalva = localStorage.getItem("senhaCadastrada");
    let idadeSalva = localStorage.getItem("idadeCadastrada");
    let codigoSalvo = localStorage.getItem("codigoCadastrado");

    // Compara TUDO 
    if (nomeReset === userSalvo && idadeReset === idadeSalva && 
        senhaAntiga === senhaSalva && seguranca === codigoSalvo) {
        
        mensagemReset.innerText = "Identidade confirmada! Crie sua nova senha abaixo.";
        mensagemReset.style.color = "green";


        document.getElementById("container-nova-senha").style.display = "block";

        document.getElementById("button-reset").style.display = "none";

    } else {
        mensagemReset.innerText = "Dados incorretos. Não podemos alterar a senha.";
        mensagemReset.style.color = "red";
    }
}

// --- FUNÇÃO PARA SALVAR A NOVA SENHA ---
function salvarNovaSenha() {
    let nova = document.getElementById("nova-senha-valor").value;

    if (nova === "") {
        alert("Digite uma senha!");
        return;
    }

    
    localStorage.setItem("senhaCadastrada", nova);
    
    alert("Senha alterada com sucesso!");
    window.location.href = "index.html";
}

