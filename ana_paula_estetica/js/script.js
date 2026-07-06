// --- 1. MENU HAMBÚRGUER ---
        const hamburgerBtn = document.getElementById('hamburger-btn');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-menu a');
        const header = document.getElementById('header');

        // Abrir/Fechar Menu
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburgerBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Fechar menu ao clicar em um link (Mobile)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburgerBtn.querySelector('i').classList.remove('fa-times');
                hamburgerBtn.querySelector('i').classList.add('fa-bars');
            });
        });

        // Efeito Header Scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
                header.style.padding = '0';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
                header.style.padding = '5px 0';
            }
        });

        // --- 2. SCROLL SUAVE PARA O FORMULÁRIO ---
        function scrollToForm() {
            document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
        }

        // --- 3. CARROSSEL DE FOTOS ---
        let slideIndex = 1;
        let slideInterval;
        const slides = document.querySelectorAll('.carousel-slide');
        const dots = document.querySelectorAll('.dot');
        const carousel = document.getElementById('carousel');

        function showSlides(n) {
            if (n > slides.length) { slideIndex = 1 }
            if (n < 1) { slideIndex = slides.length }
            
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[slideIndex-1].classList.add('active');
            dots[slideIndex-1].classList.add('active');
        }

        function changeSlide(n) {
            showSlides(slideIndex += n);
            resetInterval();
        }

        function currentSlide(n) {
            showSlides(slideIndex = n);
            resetInterval();
        }

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(() => { changeSlide(1) }, 6000); // 6 segundos
        }

        // Suporte a Swipe no Celular (Touch Events)
        let touchstartX = 0;
        let touchendX = 0;

        carousel.addEventListener('touchstart', e => {
            touchstartX = e.changedTouches[0].screenX;
        });

        carousel.addEventListener('touchend', e => {
            touchendX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            // Requer um movimento mínimo de 50px para considerar swipe
            if (touchendX < touchstartX - 50) changeSlide(1); // Esquerda -> Direita
            if (touchendX > touchstartX + 50) changeSlide(-1); // Direita -> Esquerda
        }

        // Inicializa Carrossel
        showSlides(slideIndex);
        resetInterval();

        // --- 4. SELEÇÃO DINÂMICA DE TRATAMENTOS ---
        function selectTreatment(tratamentoValue) {
            const selectElement = document.getElementById('procedimento');
            
            // Procura a opção correspondente e a seleciona
            for(let i = 0; i < selectElement.options.length; i++) {
                if(selectElement.options[i].value.includes(tratamentoValue)) {
                    selectElement.selectedIndex = i;
                    break;
                }
            }

            // Rola suavemente para a seção do formulário
            scrollToForm();

            // Destaca visualmente o select para o usuário ver que foi preenchido
            setTimeout(() => {
                selectElement.style.borderColor = 'var(--color-primary)';
                selectElement.style.boxShadow = '0 0 0 4px rgba(212, 175, 55, 0.2)';
                
                // Remove o destaque após 2 segundos
                setTimeout(() => {
                    selectElement.style.borderColor = '#e0e0e0';
                    selectElement.style.boxShadow = 'none';
                }, 2000);
            }, 600); // Tempo para o scroll acontecer
        }

        // --- 5. FAQ INTERATIVO (ACCORDION) ---
        const faqQuestions = document.querySelectorAll('.faq-question');

        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                const answer = question.nextElementSibling;
                const isActive = item.classList.contains('active');

                // Fecha todas as outras respostas abertas
                document.querySelectorAll('.faq-item').forEach(faqItem => {
                    faqItem.classList.remove('active');
                    faqItem.querySelector('.faq-answer').style.maxHeight = null;
                });

                // Se o item clicado não estava ativo, abre ele
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        });

        // --- 6. VALIDAÇÃO E ENVIO PARA O WHATSAPP ---
        function sendToWhatsapp(event) {
            event.preventDefault();

            const nomeInput = document.getElementById('nome');
            const procInput = document.getElementById('procedimento');
            const nomeError = document.getElementById('nomeError');
            const procError = document.getElementById('procError');

            let isValid = true;

            // Validação de Nome
            if (nomeInput.value.trim() === '') {
                nomeError.style.display = 'block';
                nomeInput.style.borderColor = '#dc3545';
                isValid = false;
            } else {
                nomeError.style.display = 'none';
                nomeInput.style.borderColor = '#e0e0e0';
            }

            // Validação de Procedimento
            if (procInput.value === '') {
                procError.style.display = 'block';
                procInput.style.borderColor = '#dc3545';
                isValid = false;
            } else {
                procError.style.display = 'none';
                procInput.style.borderColor = '#e0e0e0';
            }

            // Se for válido, constrói o link e redireciona
            if (isValid) {
                // Número do WhatsApp da Clínica (somente números)
                const phoneNumber = '5511999999999'; 
                
                const nome = nomeInput.value.trim();
                const procedimento = procInput.options[procInput.selectedIndex].text;
                
                // Mensagem formatada e amigável
                const message = `Olá, Ana Paula! Vi o seu site e gostaria de agendar / saber mais informações sobre: *${procedimento}*. Meu nome é *${nome}*.`;
                
                // Codifica o texto para URL (substitui espaços por %20, etc)
                const encodedMessage = encodeURIComponent(message);
                
                // Link final da API do WhatsApp
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
                
                // Abre em uma nova aba
                window.open(whatsappUrl, '_blank');
                
                // (Opcional) Limpar o formulário após enviar
                // document.getElementById('whatsappForm').reset();
            }
        }