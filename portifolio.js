/* ============================================
   JAVASCRIPT: Interatividade e Funcionalidades
   ============================================ */

/* 
   Este arquivo JavaScript adiciona interatividade ao site.
   Funcionalidades incluem:
   1. Menu mobile responsivo
   2. Scroll suave para links de navegação
   3. Animações ao rolar a página (fade-in)
   4. Destaque do link de navegação ativo
   5. Botão "voltar ao topo"
*/

/* ============================================
   1. MENU MOBILE (Hamburger Menu)
   ============================================ */

/*
   Função: Criar um menu responsivo que aparece/desaparece em telas menores
   O que faz: Alterna entre mostrar e esconder o menu quando clicamos no botão hamburger
*/

// Espera o HTML carregar completamente antes de executar o código
document.addEventListener('DOMContentLoaded', function() {
    
    // Cria o botão hamburger dinamicamente (se não existir)
    criarBotaoHamburger();
    
    // Adiciona evento de clique ao botão hamburger
    const botaoHamburger = document.querySelector('.hamburger');
    const navLista = document.querySelector('.nav-lista');
    
    if (botaoHamburger) {
        botaoHamburger.addEventListener('click', function() {
            // Alterna a classe 'ativo' que mostra/esconde o menu
            navLista.classList.toggle('ativo');
            botaoHamburger.classList.toggle('ativo');
        });
    }
    
    // Fecha o menu quando um link é clicado
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', function() {
            navLista.classList.remove('ativo');
            if (botaoHamburger) {
                botaoHamburger.classList.remove('ativo');
            }
        });
    });
});

/*
   Função auxiliar: Cria o botão hamburger (três linhas) para o menu mobile
   Por que é necessário: Em telas pequenas, o menu não cabe horizontalmente
*/
function criarBotaoHamburger() {
    const header = document.querySelector('.header .container');
    
    // Verifica se o botão já existe para não duplicar
    if (document.querySelector('.hamburger')) {
        return;
    }
    
    // Cria o elemento do botão
    const botao = document.createElement('button');
    botao.className = 'hamburger';
    botao.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    // Insere o botão antes da navegação
    const nav = document.querySelector('.nav');
    header.insertBefore(botao, nav);
}

/* ============================================
   2. SCROLL SUAVE (Smooth Scroll)
   ============================================ */

/*
   Função: Fazer o scroll para uma seção ser suave em vez de instantâneo
   O que faz: Quando você clica em um link que aponta para uma seção (#sobre, #projetos, etc),
              a página rola suavemente até aquela seção
*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Previne o comportamento padrão do link
        e.preventDefault();
        
        // Obtém o ID da seção para a qual vamos rolar
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        // Se a seção existe, rola até ela suavemente
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth', // Scroll suave
                block: 'start'      // Alinha ao topo da viewport
            });
        }
    });
});

/* ============================================
   3. ANIMAÇÕES AO ROLAR A PÁGINA (Scroll Animation)
   ============================================ */

/*
   Função: Adicionar efeito de fade-in (aparecimento) quando os elementos entram na viewport
   O que faz: Quando você rola a página e um elemento fica visível, ele aparece com uma animação suave
   Tecnologia: Intersection Observer API (moderna e eficiente)
*/

// Cria um observador para detectar quando elementos entram na viewport
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Se o elemento está visível na tela
        if (entry.isIntersecting) {
            // Adiciona a classe 'visivel' que ativa a animação CSS
            entry.target.classList.add('visivel');
            
            // Para de observar este elemento (já que a animação já aconteceu)
            observador.unobserve(entry.target);
        }
    });
}, {
    // Configurações do observador
    threshold: 0.1 // Ativa quando 10% do elemento está visível
});

// Seleciona todos os cards e projetos para animar
const elementosParaAnimar = document.querySelectorAll('.card, .projeto-card, section');
elementosParaAnimar.forEach(elemento => {
    // Adiciona a classe 'animavel' para preparar a animação
    elemento.classList.add('animavel');
    // Começa a observar o elemento
    observador.observe(elemento);
});

/* ============================================
   4. DESTAQUE DO LINK ATIVO (Active Link Highlight)
   ============================================ */

/*
   Função: Destacar qual seção está sendo visualizada no menu de navegação
   O que faz: Quando você rola para uma seção, o link correspondente no menu fica destacado
*/

window.addEventListener('scroll', function() {
    // Obtém a posição atual do scroll
    const scrollPosition = window.scrollY + 100;
    
    // Obtém todas as seções da página
    const secoes = document.querySelectorAll('section, main > div');
    
    // Para cada seção, verifica se ela está na viewport
    secoes.forEach(secao => {
        const id = secao.getAttribute('id');
        
        if (id) {
            const offset = secao.offsetTop;
            const altura = secao.offsetHeight;
            
            // Se a seção está visível, destaca o link correspondente
            if (scrollPosition >= offset && scrollPosition < offset + altura) {
                // Remove a classe 'ativo' de todos os links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('ativo');
                });
                
                // Adiciona a classe 'ativo' ao link correspondente
                const linkAtivo = document.querySelector(`a[href="#${id}"]`);
                if (linkAtivo) {
                    linkAtivo.classList.add('ativo');
                }
            }
        }
    });
});

/* ============================================
   5. BOTÃO "VOLTAR AO TOPO" (Back to Top Button)
   ============================================ */

/*
   Função: Mostrar um botão que leva de volta ao topo quando você rola para baixo
   O que faz: Quando você rola mais de 300px para baixo, um botão aparece no canto inferior direito
*/

// Cria o botão "voltar ao topo"
function criarBotaoVoltarAoTopo() {
    // Verifica se o botão já existe
    if (document.querySelector('.voltar-ao-topo')) {
        return;
    }
    
    const botao = document.createElement('button');
    botao.className = 'voltar-ao-topo';
    botao.innerHTML = '↑';
    botao.title = 'Voltar ao topo';
    
    // Adiciona o botão ao final do body
    document.body.appendChild(botao);
    
    // Evento de clique para voltar ao topo
    botao.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Cria o botão quando a página carrega
document.addEventListener('DOMContentLoaded', criarBotaoVoltarAoTopo);

// Mostra/esconde o botão conforme você rola
window.addEventListener('scroll', function() {
    const botao = document.querySelector('.voltar-ao-topo');
    
    if (botao) {
        // Se você rolou mais de 300px para baixo, mostra o botão
        if (window.scrollY > 300) {
            botao.style.display = 'block';
        } else {
            botao.style.display = 'none';
        }
    }
});

/* ============================================
   6. VALIDAÇÃO DE FORMULÁRIO (Bonus)
   ============================================ */

/*
   Função: Validar um formulário de contato antes de enviar
   O que faz: Verifica se os campos obrigatórios foram preenchidos
   Nota: Este é um exemplo básico. Em produção, você também validaria no servidor.
*/

function validarFormulario(event) {
    // Previne o envio padrão do formulário
    event.preventDefault();
    
    // Obtém os campos do formulário
    const nome = document.querySelector('input[name="nome"]');
    const email = document.querySelector('input[name="email"]');
    const mensagem = document.querySelector('textarea[name="mensagem"]');
    
    // Se os campos existem, valida-os
    if (nome && email && mensagem) {
        // Verifica se os campos estão vazios
        if (!nome.value.trim()) {
            alert('Por favor, preencha o campo Nome');
            return false;
        }
        
        if (!email.value.trim() || !email.value.includes('@')) {
            alert('Por favor, preencha o campo Email com um endereço válido');
            return false;
        }
        
        if (!mensagem.value.trim()) {
            alert('Por favor, preencha o campo Mensagem');
            return false;
        }
        
        // Se tudo está válido, mostra uma mensagem de sucesso
        alert('Mensagem enviada com sucesso! Obrigado por entrar em contato.');
        // Aqui você poderia enviar os dados para um servidor
        return true;
    }
}

// Adiciona o evento de validação ao formulário (se existir)
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.querySelector('form');
    if (formulario) {
        formulario.addEventListener('submit', validarFormulario);
    }
});

/* ============================================
   7. EFEITO DE DIGITAÇÃO (Typing Effect) - BONUS
   ============================================ */

/*
   Função: Criar um efeito de digitação no título principal
   O que faz: O texto aparece como se estivesse sendo digitado letra por letra
*/

function efetoDigitacao(elemento, texto, velocidade = 50) {
    let indice = 0;
    elemento.innerHTML = ''; // Limpa o conteúdo
    
    // Função que adiciona uma letra por vez
    function digitar() {
        if (indice < texto.length) {
            elemento.innerHTML += texto.charAt(indice);
            indice++;
            // Chama a função novamente após a velocidade especificada
            setTimeout(digitar, velocidade);
        }
    }
    
    // Inicia o efeito
    digitar();
}

// Aplica o efeito ao título do hero (se existir)
document.addEventListener('DOMContentLoaded', function() {
    const titulo = document.querySelector('.hero-titulo');
    if (titulo) {
        const textoOriginal = titulo.textContent;
        efetoDigitacao(titulo, textoOriginal, 50);
    }
});

/* ============================================
   8. CONTADOR DE ESTATÍSTICAS (Bonus)
   ============================================ */

/*
   Função: Animar números quando a seção fica visível
   O que faz: Quando você rola até uma seção com estatísticas, os números contam de 0 até o valor final
*/

function animarContador(elemento, valorFinal, duracao = 2000) {
    let valorAtual = 0;
    const incremento = valorFinal / (duracao / 16); // 16ms é o intervalo padrão de animação
    
    const intervalo = setInterval(() => {
        valorAtual += incremento;
        
        if (valorAtual >= valorFinal) {
            elemento.textContent = valorFinal;
            clearInterval(intervalo);
        } else {
            elemento.textContent = Math.floor(valorAtual);
        }
    }, 16);
}

// Observa elementos com a classe 'contador' para animar
const observadorContador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animado')) {
            const valorFinal = parseInt(entry.target.getAttribute('data-valor'));
            animarContador(entry.target, valorFinal);
            entry.target.classList.add('animado');
            observadorContador.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

// Seleciona todos os contadores
document.querySelectorAll('.contador').forEach(contador => {
    observadorContador.observe(contador);
});

/* ============================================
   FIM DO ARQUIVO JAVASCRIPT
   ============================================ */