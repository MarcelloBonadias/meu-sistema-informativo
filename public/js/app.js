/**
 * Doces Sonhos — app.js
 * Interações e animações do site
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. ANIMAÇÕES DE ENTRADA (IntersectionObserver)
    // ==========================================
    const elementosAnimados = document.querySelectorAll('.animar');

    if (elementosAnimados.length > 0) {
        const observadorAnimacao = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    observadorAnimacao.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        elementosAnimados.forEach(el => observadorAnimacao.observe(el));
    }


    // ==========================================
    // 2. CABEÇALHO — sombra ao rolar
    // ==========================================
    const cabecalho = document.getElementById('cabecalho');

    if (cabecalho) {
        const aoRolar = () => {
            cabecalho.classList.toggle('rolado', window.scrollY > 20);
        };

        window.addEventListener('scroll', aoRolar, { passive: true });
        aoRolar(); // aplica no carregamento caso já esteja rolado
    }


    // ==========================================
    // 3. MENU MOBILE
    // ==========================================
    const btnMenu   = document.getElementById('btn-menu');
    const navLista  = document.querySelector('.nav-lista');

    if (btnMenu && navLista) {
        btnMenu.addEventListener('click', () => {
            const estaAberto = navLista.classList.toggle('aberto');
            btnMenu.setAttribute('aria-expanded', estaAberto);
            document.body.style.overflow = estaAberto ? 'hidden' : '';
        });

        // Fecha o menu ao clicar em um link
        navLista.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLista.classList.remove('aberto');
                btnMenu.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });

        // Fecha o menu ao clicar fora (overlay)
        document.addEventListener('click', (e) => {
            if (!cabecalho || cabecalho.contains(e.target)) return;
            if (navLista.classList.contains('aberto')) {
                navLista.classList.remove('aberto');
                btnMenu.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    }


    // ==========================================
    // 4. FORMULÁRIO DE CONTATO — feedback visual
    // ==========================================
    const formulario = document.querySelector('.contato-form');

    if (formulario) {
        formulario.addEventListener('submit', async (e) => {
            e.preventDefault();

            const btnEnviar = formulario.querySelector('button[type="submit"]');
            const textoOriginal = btnEnviar.textContent;

            // Estado de carregamento
            btnEnviar.textContent = 'Enviando…';
            btnEnviar.disabled = true;

            // Simula envio (substitua por fetch() para integração real)
            await esperar(1500);

            // Feedback de sucesso
            btnEnviar.textContent = '✓ Mensagem enviada!';
            btnEnviar.style.backgroundColor = '#4CAF50';

            await esperar(2500);

            // Restaura o botão e limpa o form
            btnEnviar.textContent = textoOriginal;
            btnEnviar.style.backgroundColor = '';
            btnEnviar.disabled = false;
            formulario.reset();
        });
    }


    // ==========================================
    // 5. SCROLL SUAVE para âncoras (fallback para browsers sem suporte)
    // ==========================================
    if (!CSS.supports('scroll-behavior', 'smooth')) {
        document.querySelectorAll('a[href^="#"]').forEach(ancora => {
            ancora.addEventListener('click', (e) => {
                const alvo = document.querySelector(ancora.getAttribute('href'));
                if (alvo) {
                    e.preventDefault();
                    alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

});


// ==========================================
// UTILITÁRIO
// ==========================================
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}