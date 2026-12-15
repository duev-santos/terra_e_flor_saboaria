// ==========================================
// BANCO DE DADOS DE PRODUTOS & INGREDIENTES
// ==========================================
const PRODUCTS = [
            {
                id: 'sab-lavanda-argila',
                name: 'Sabonete em Barra Lavanda & Argila Roxa',
                shortName: 'Lavanda & Argila Roxa',
                category: 'sabonetes',
                subcategory: 'Sabonete em Barra',
                price: 34.00,
                weight: '120g • Cura de 30 dias',
                aroma: 'Floral herbal relaxante com notas de lavanda francesa',
                featured: true,
                image: 'assets/Lavanda%20%26%20Argila%20Roxa.jpeg',
                badges: ['Vegano', 'Cold Process', 'Pele Sensível'],
                benefits: 'Formulado pelo método tradicional de saponificação a frio para preservar toda a glicerina natural dos óleos vegetais. A argila roxa rica em magnésio promove uma limpeza suave e revitalizante, enquanto o óleo essencial puro de lavanda acalma peles sensibilizadas e transforma o banho em um ritual noturno de descanso.',
                ingredients: [
                    'Azeite de Oliva Extra Virgem saponificado',
                    'Óleo de Coco Palmiste orgânico',
                    'Manteiga de Karité não refinada',
                    'Argila Roxa mineral natural',
                    'Óleo Essencial de Lavanda Francesa (Lavandula angustifolia)',
                    'Flores secas de lavanda para decoração'
                ],
                usage: 'Umedeça a barra e massageie entre as mãos ou diretamente sobre a pele úmida até formar espuma cremosa. Conserve em saboneteira drenante para maior durabilidade.'
            },
            {
                id: 'sab-aveia-mel',
                name: 'Sabonete em Barra Aveia & Mel Cru',
                shortName: 'Aveia & Mel Cru',
                category: 'sabonetes',
                subcategory: 'Sabonete em Barra',
                price: 36.00,
                weight: '120g • Esfoliação Suave',
                aroma: 'Adocicado natural de mel silvestre e cereal morno',
                featured: true,
                image: 'assets/Aveia%20%26%20Mel%20Cru.jpeg',
                badges: ['Nutritivo', 'Sem Fragrância Sintética', 'Artesanal'],
                benefits: 'Um verdadeiro abraço para peles secas ou delicadas. Os flocos finos de aveia promovem uma microesfoliação gentil que remove células mortas sem agredir, enquanto o mel cru orgânico atua como umectante natural, retendo a hidratação e deixando toque aveludado.',
                ingredients: [
                    'Azeite de Oliva Extra Virgem',
                    'Óleo de Amêndoas Doces prensado a frio',
                    'Mel Cru Silvestre de apiário sustentável',
                    'Farinha e flocos de Aveia coloidal',
                    'Manteiga de Cacau pura',
                    'Vitamina E natural (Tocoferol)'
                ],
                usage: 'Ideal para uso diário no rosto e no corpo. Massageie suavemente em movimentos circulares e enxágue com água morna.'
            },
            {
                id: 'sab-alecrim-cha-verde',
                name: 'Sabonete em Barra Alecrim & Chá Verde',
                shortName: 'Alecrim & Chá Verde',
                category: 'sabonetes',
                subcategory: 'Sabonete em Barra',
                price: 34.00,
                weight: '120g • Refrescante',
                aroma: 'Fresco e revigorante de folhas de alecrim e hortelã',
                featured: false,
                image: 'assets/Alecrim%20%26%20Cha%CC%81%20Verde.jpeg',
                badges: ['Vegano', 'Antioxidante', 'Energizante'],
                benefits: 'Perfeito para banhos matinais revigorantes. A infusão concentrada de chá verde combate os radicais livres e auxilia no controle da oleosidade equilibrada, enquanto os óleos essenciais de alecrim e menta estimulam a circulação e despertam os sentidos.',
                ingredients: [
                    'Infusão orgânica de Chá Verde (Camellia sinensis)',
                    'Azeite de Oliva & Óleo de Rícino',
                    'Argila Verde mineral purificante',
                    'Óleo Essencial de Alecrim (Rosmarinus officinalis)',
                    'Óleo Essencial de Hortelã-Pimenta'
                ],
                usage: 'Aplique sobre a pele molhada durante o banho matinal, inspirando profundamente o vapor aromático.'
            },
            {
                id: 'sab-liq-verbena-oliva',
                name: 'Sabonete Líquido Botânico Verbena & Oliva',
                shortName: 'Líquido Verbena & Oliva',
                category: 'sabonetes',
                subcategory: 'Sabonete Líquido',
                price: 58.00,
                weight: '250ml • Frasco Âmbar Reutilizável',
                aroma: 'Cítrico herbal sofisticado de verbena e folhas verdes',
                featured: true,
                image: 'assets/Sabonete%20Li%CC%81quido%20Bota%CC%82nico%20Verbena%20%26%20Oliva.jpeg',
                badges: ['Biodegradável', 'Frasco Âmbar', 'Mãos & Corpo'],
                benefits: 'Base lavante 100% vegetal derivada do óleo de oliva e coco, livre de lauril sulfato. Limpa profundamente mãos e corpo sem ressecar, mantendo o pH fisiológico da pele protegido. Seu frasco em vidro âmbar protege os óleos essenciais da luz e decora o lavabo.',
                ingredients: [
                    'Água purificada e Hidrolato de Verbena',
                    'Tensoativos suaves derivados do Coco e Oliva',
                    'Glicerina Vegetal bidestilada',
                    'Extrato glicerinado de Aloe Vera',
                    'Óleo Essencial de Verbena e Capim-Limão'
                ],
                usage: 'Aplique uma pequena quantidade nas mãos ou esponja úmida, massageie até espumar e enxágue.'
            },
            {
                id: 'sab-liq-camomila-calendula',
                name: 'Sabonete Líquido Calmante Camomila & Calêndula',
                shortName: 'Líquido Camomila & Calêndula',
                category: 'sabonetes',
                subcategory: 'Sabonete Líquido',
                price: 62.00,
                weight: '250ml • Peles Delicadas',
                aroma: 'Suave e reconfortante de flores de camomila',
                featured: false,
                image: 'assets/Sabonete%20Li%CC%81quido%20Calmante%20Camomila%20%26%20Cale%CC%82ndula.jpeg',
                badges: ['Hipoalergênico', 'Vegano', 'Ultra Suave'],
                benefits: 'Desenvolvido com extrato concentrado de flores de calêndula e camomila romana, conhecidos por suas propriedades calmantes e regeneradoras. Indicado para banhos relaxantes e peles reativas que precisam de limpeza gentil.',
                ingredients: [
                    'Extrato botânico de Calêndula officinalis',
                    'Água floral de Camomila',
                    'Betaína de Coco natural',
                    'Pantenol vegetal (Pró-vitamina B5)',
                    'Óleo Essencial de Camomila Romana'
                ],
                usage: 'Use no banho diário ou na higiene facial suave. Enxágue abundantemente.'
            },
            {
                id: 'sab-liq-capim-limao-aloe',
                name: 'Sabonete Líquido Refrescante Capim-Limão & Aloe Vera',
                shortName: 'Líquido Capim-Limão & Aloe Vera',
                category: 'sabonetes',
                subcategory: 'Sabonete Líquido',
                price: 60.00,
                weight: '250ml • Frescor Botânico',
                aroma: 'Cítrico e herbal, com notas frescas de capim-limão',
                featured: false,
                image: 'assets/Sabonete%20Li%CC%81quido%20Refrescante%20Capim-Lima%CC%83o%20%26%20Aloe%20Vera.jpeg',
                badges: ['Vegano', 'Aloe Vera', 'Mãos & Corpo'],
                benefits: 'Uma limpeza suave para o dia a dia, com aroma cítrico de capim-limão e aloe vera na composição. A fórmula de origem vegetal deixa a pele confortável e perfumada após o banho.',
                ingredients: [
                    'Base lavante vegetal derivada do Coco',
                    'Extrato de Aloe Vera',
                    'Glicerina Vegetal',
                    'Óleo Essencial de Capim-Limão',
                    'Água purificada'
                ],
                usage: 'Aplique uma pequena quantidade nas mãos ou sobre a pele úmida, massageie até formar espuma e enxágue.'
            },
            {
                id: 'oleo-amendoas-rosa',
                name: 'Óleo Corporal Nutritivo Amêndoas & Rosa Mosqueta',
                shortName: 'Óleo Amêndoas & Rosa Mosqueta',
                category: 'oleos',
                subcategory: 'Óleo Corporal',
                price: 78.00,
                weight: '120ml • Toque Seco',
                aroma: 'Floral delicado de gerânio rosa e baunilha natural',
                featured: true,
                image: 'assets/O%CC%81leo%20Corporal%20Nutritivo%20Ame%CC%82ndoas%20%26%20Rosa%20Mosqueta.jpeg',
                badges: ['Prensado a Frio', '100% Puro', 'Alta Absorção'],
                benefits: 'Elixir corporal rico em ácidos graxos essenciais ômega 3, 6 e 9. O óleo de rosa mosqueta auxilia na uniformização e elasticidade da pele, enquanto o óleo de amêndoas doces nutre profundamente sem deixar sensação pegajosa.',
                ingredients: [
                    'Óleo de Amêndoas Doces prensado a frio',
                    'Óleo de Rosa Mosqueta virgem (Rosa rubiginosa)',
                    'Óleo de Semente de Uva',
                    'Óleo Essencial de Gerânio Rosa',
                    'Vitamina E pura antioxidante'
                ],
                usage: 'Aplique sobre a pele ainda úmida logo após o banho para selar a hidratação, ou na pele seca em massagens nutritivas.'
            },
            {
                id: 'oleo-lavanda-jojoba',
                name: 'Óleo Corporal Relaxante Lavanda & Jojoba',
                shortName: 'Óleo Lavanda & Jojoba',
                category: 'oleos',
                subcategory: 'Óleo Corporal',
                price: 82.00,
                weight: '120ml • Ritual Noturno',
                aroma: 'Aromaterapia pura de lavanda fina e cedro atlas',
                featured: false,
                image: 'assets/O%CC%81leo%20Corporal%20Relaxante%20Lavanda%20%26%20Jojoba.jpeg',
                badges: ['Aromaterapia', 'Vegano', 'Biocompatível'],
                benefits: 'O óleo de jojoba possui estrutura molecular semelhante ao manto lipídico natural da pele, garantindo absorção imediata. Combinado à lavanda e ao cedro, desacelera a mente antes de dormir enquanto deixa a pele luminosa.',
                ingredients: [
                    'Óleo de Jojoba dourado orgânico',
                    'Óleo de Girassol prensado a frio',
                    'Óleo Essencial de Lavanda Francesa',
                    'Óleo Essencial de Cedro Atlas',
                    'Extrato de Alecrim antioxidante'
                ],
                usage: 'Aqueça algumas gotas entre as palmas das mãos, respire fundo o aroma e massageie ombros, braços e pernas antes de deitar.'
            },
            {
                id: 'oleo-maracuja-semente-uva',
                name: 'Óleo Corporal Leve Maracujá & Semente de Uva',
                shortName: 'Óleo Maracujá & Semente de Uva',
                category: 'oleos',
                subcategory: 'Óleo Corporal',
                price: 76.00,
                weight: '120ml • Toque Leve',
                aroma: 'Frutado suave e fresco de maracujá',
                featured: false,
                image: 'assets/O%CC%81leo%20Corporal%20Leve%20Maracuja%CC%81%20%26%20Semente%20de%20Uva.jpeg',
                badges: ['Óleos Vegetais', 'Vegano', 'Uso Diário'],
                benefits: 'Uma combinação de óleos vegetais com textura leve para acompanhar a rotina de cuidado corporal. Espalha-se facilmente durante a massagem e deixa a pele macia, com um aroma delicado de maracujá.',
                ingredients: [
                    'Óleo de Semente de Uva prensado a frio',
                    'Óleo de Maracujá',
                    'Óleo de Girassol',
                    'Vitamina E',
                    'Fragrância natural de Maracujá'
                ],
                usage: 'Aplique algumas gotas sobre a pele limpa e massageie até a completa absorção.'
            },
            {
                id: 'kit-banho-basico',
                name: 'Kit de Banho Básico',
                shortName: 'Kit Banho Básico',
                category: 'kits',
                subcategory: 'Kit Banho',
                price: 54.00,
                weight: '1 Sabonete 120g + 1 Saquinho de Sisal',
                aroma: 'Aroma floral herbal de lavanda',
                featured: false,
                image: 'assets/Kit%20de%20Banho%20Ba%CC%81sico.jpeg',
                badges: ['Essenciais do Banho', 'Artesanal', 'Presenteável'],
                benefits: 'Um conjunto simples para começar sua rotina de banho artesanal. Acompanha o Sabonete em Barra Lavanda & Argila Roxa e um saquinho de sisal que ajuda a criar espuma e facilita o uso da barra.',
                ingredients: [
                    '1x Sabonete em Barra Lavanda & Argila Roxa (120g)',
                    '1x Saquinho Esfoliante & Porta-Sabonete de Sisal'
                ],
                usage: 'Coloque a barra no saquinho de sisal, umedeça e massageie suavemente sobre a pele. Após o uso, pendure o saquinho para secar.'
            },
            {
                id: 'kit-ritual-completo',
                name: 'Kit Ritual Banho Botânico Completo',
                shortName: 'Kit Ritual Completo',
                category: 'kits',
                subcategory: 'Kit Ritual',
                price: 154.00,
                weight: '3 Produtos + Caixa Presente',
                aroma: 'Harmonia completa de lavanda, oliva e amêndoas',
                featured: false,
                image: 'assets/Kit%20Ritual%20Banho%20Bota%CC%82nico%20Completo.jpeg',
                badges: ['Mais Vendido', 'Economia de 10%', 'Embalagem Presente'],
                benefits: 'A experiência completa da Terra & Flor Botânica reunida em uma caixa kraft rígida com fita de algodão cru. Contém 1 Sabonete em Barra Lavanda & Argila, 1 Sabonete Líquido Verbena & Oliva (250ml) e 1 Óleo Corporal Amêndoas & Rosa Mosqueta (120ml).',
                ingredients: [
                    '1x Sabonete em Barra Lavanda & Argila Roxa (120g)',
                    '1x Sabonete Líquido Verbena & Oliva (250ml)',
                    '1x Óleo Corporal Amêndoas & Rosa Mosqueta (120ml)',
                    'Acompanha cartão botânico personalizável'
                ],
                usage: 'Ideal para presentear alguém especial ou transformar sua rotina diária em um spa natural em casa.'
            },
            {
                id: 'kit-duo-barras',
                name: 'Kit Duo Sabonetes Artesanais + Saboneteira',
                shortName: 'Kit Duo & Saboneteira',
                category: 'kits',
                subcategory: 'Kit Presente',
                price: 96.00,
                weight: '2 Barras 120g + Cerâmica',
                aroma: 'Lavanda relaxante & Aveia nutritiva',
                featured: false,
                image: 'assets/Kit%20Duo%20Sabonetes%20Artesanais%20%2B%20Saboneteira.jpeg',
                badges: ['Zero Plástico', 'Presente Ideal'],
                benefits: 'O par perfeito para iniciar na saboaria natural. Inclui nossos dois sabonetes em barra mais amados (Lavanda & Argila e Aveia & Mel) acompanhados de uma saboneteira artesanal drenante para prolongar a vida útil das barras.',
                ingredients: [
                    '1x Sabonete Lavanda & Argila Roxa (120g)',
                    '1x Sabonete Aveia & Mel Cru (120g)',
                    '1x Saboneteira Artesanal com escoamento'
                ],
                usage: 'Alterne as barras conforme a necessidade do seu dia: Aveia & Mel para hidratação matinal e Lavanda para relaxar à noite.'
            },
            {
                id: 'acess-saboneteira-ceramica',
                name: 'Saboneteira de Cerâmica Artesanal Drenante',
                shortName: 'Saboneteira de Cerâmica',
                category: 'acessorios',
                subcategory: 'Acessório de Banho',
                price: 48.00,
                weight: '13cm x 9cm • Feita no Torno',
                aroma: 'Argila terracota e esmalte natural fosco',
                featured: false,
                image: 'assets/Saboneteira%20de%20Cera%CC%82mica%20Artesanal%20Drenante.jpeg',
                badges: ['Cerâmica Autoral', 'Alta Durabilidade'],
                benefits: 'Modelada manualmente por ceramistas locais com canais de escoamento que impedem o acúmulo de água. Essencial para manter os sabonetes artesanais firmes, secos e rendendo até 40% mais.',
                ingredients: [
                    'Argila terracota natural de alta temperatura',
                    'Esmalte cerâmico atóxico acetinado',
                    'Base com relevos drenantes'
                ],
                usage: 'Posicione em local arejado do box ou lavabo e lave periodicamente com água corrente.'
            },
            {
                id: 'acess-escova-bucha',
                name: 'Kit Escova Corporal de Madeira & Bucha Vegetal',
                shortName: 'Escova & Bucha Vegetal',
                category: 'acessorios',
                subcategory: 'Acessório de Banho',
                price: 54.00,
                weight: '100% Biodegradável',
                aroma: 'Madeira de faia natural e fibras vegetais',
                featured: false,
                image: 'assets/Kit%20Escova%20Corporal%20de%20Madeira%20%26%20Bucha%20Vegetal.jpeg',
                badges: ['Zero Plástico', 'Compostável', 'Esfoliação'],
                benefits: 'Conjunto sustentável para esfoliação corporal e ativação da circulação sanguínea. A escova possui cabo de madeira reflorestada e cerdas naturais macias; a bucha vegetal cultivada sem agrotóxicos substitui esponjas sintéticas.',
                ingredients: [
                    'Madeira de reflorestamento tratada com óleo natural',
                    'Cerdas naturais de sisal e tampico',
                    'Bucha vegetal (Luffa cylindrica) seca ao sol'
                ],
                usage: 'Use no banho com seu sabonete favorito em movimentos ascendentes em direção ao coração. Pendure para secar após o uso.'
            },
            {
                id: 'acess-saquinho-sisal',
                name: 'Saquinho Esfoliante & Porta-Sabonete de Sisal',
                shortName: 'Saquinho de Sisal Natural',
                category: 'acessorios',
                subcategory: 'Acessório de Banho',
                price: 24.00,
                weight: '14cm x 9cm • Fibra Pura',
                aroma: 'Fibra natural de agave sisalana',
                featured: false,
                image: 'assets/Saquinho%20Esfoliante%20%26%20Porta-Sabonete%20de%20Sisal.jpeg',
                badges: ['Aproveitamento Total', 'Biodegradável'],
                benefits: 'Coloque seu sabonete inteiro ou os pedacinhos finais dentro do saquinho de sisal para criar uma espuma rica e obter uma esfoliação suave. Possui cordão de algodão para pendurar no registro e secar rapidamente.',
                ingredients: [
                    '100% fibra natural de Sisal trançado',
                    'Cordão de fechamento em algodão cru'
                ],
                usage: 'Insira o sabonete no interior, umedeça e passe suavemente pelo corpo. Após o banho, pendure pelo cordão.'
            }
        ];

        const INGREDIENTS_GUIDE = [
            {
                name: 'Lavanda Francesa',
                latin: 'Lavandula angustifolia',
                image: 'assets/Lavanda%20Francesa.jpeg',
                icon: 'flower-2',
                shortDesc: 'Acalma irritações da pele, equilibra a oleosidade e promove relaxamento profundo.',
                details: 'Destilada a vapor das flores colhidas no auge da floração, nosso óleo essencial de lavanda oferece ação cicatrizante suave e aromaterapia relaxante.'
            },
            {
                name: 'Extrato de Aveia',
                latin: 'Avena sativa',
                image: 'assets/Extrato%20de%20Aveia.jpeg',
                icon: 'wheat',
                shortDesc: 'Limpa gentilmente enquanto hidrata, acalma e protege peles sensíveis e secas.',
                details: 'Rica em betaglucanas e avenantramidas, a aveia forma um filme protetor hidratante sobre a barreira cutânea, aliviando ressecamentos.'
            },
            {
                name: 'Mel Cru Orgânico',
                latin: 'Melipona & Apis sustentável',
                image: 'assets/Mel%20Cru%20Orga%CC%82nico.jpeg',
                icon: 'droplets',
                shortDesc: 'Umectante natural que retém a umidade na pele e nutre com enzimas puras.',
                details: 'Colhido sem aquecimento para preservar seus antioxidantes naturais, o mel traz cremosidade à espuma e luminosidade imediata à pele.'
            },
            {
                name: 'Azeite de Oliva Extra Virgem',
                latin: 'Olea europaea',
                image: 'assets/Azeite%20de%20Oliva%20Extra%20Virgem.jpeg',
                icon: 'leaf',
                shortDesc: 'Rico em esqualeno e vitaminas A e E para uma pele macia, elástica e saudável.',
                details: 'Base principal das nossas barras de sabonete (estilo Castela), garante uma limpeza que nunca repuxa a pele.'
            }
        ];

        // ==========================================
        // ESTADO DA APLICAÇÃO
        // ==========================================
        let state = {
            currentPage: 'home',
            selectedCategory: 'todos',
            selectedProductId: null,
            productDetailQty: 1,
            cart: [],
            prefilledOrderText: ''
        };

        // ==========================================
        // INICIALIZAÇÃO
        // ==========================================
        document.addEventListener('DOMContentLoaded', () => {
            renderPage('home');
            updateCartUI();
        });

        // ==========================================
        // NAVEGAÇÃO ENTRE PÁGINAS (SPA)
        // ==========================================
        function navigateTo(page, options = {}) {
            state.currentPage = page;
            if (options.productId) {
                state.selectedProductId = options.productId;
                state.productDetailQty = 1;
            }
            if (options.category) {
                state.selectedCategory = options.category;
            }
            if (options.prefillOrder !== undefined) {
                state.prefilledOrderText = options.prefillOrder;
            }

            // Atualiza links ativos no cabeçalho
            document.querySelectorAll('.nav-link').forEach(btn => {
                if (btn.dataset.nav === page) {
                    btn.classList.add('border-clay', 'text-clay');
                    btn.classList.remove('border-transparent');
                } else {
                    btn.classList.remove('border-clay', 'text-clay');
                    btn.classList.add('border-transparent');
                }
            });

            renderPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function openCatalogWithFilter(category) {
            navigateTo('produtos', { category });
        }

        function openProductDetail(productId) {
            navigateTo('detalhes', { productId });
        }

        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        }

        // ==========================================
        // RENDERIZADOR PRINCIPAL DE PÁGINAS
        // ==========================================
        function renderPage(page) {
            const container = document.getElementById('app-content');
            
            switch (page) {
                case 'home':
                    container.innerHTML = getHomeHTML();
                    break;
                case 'produtos':
                    container.innerHTML = getProductsHTML();
                    break;
                case 'detalhes':
                    container.innerHTML = getProductDetailHTML(state.selectedProductId);
                    break;
                case 'ingredientes':
                    container.innerHTML = getIngredientsPageHTML();
                    break;
                case 'sobre':
                    container.innerHTML = getAboutHTML();
                    break;
                case 'contato':
                    container.innerHTML = getContactHTML();
                    break;
                default:
                    container.innerHTML = getHomeHTML();
            }

            // Re-inicializa ícones Lucide após injetar HTML
            lucide.createIcons();
        }

        // ==========================================
        // 1. PÁGINA HOME (INÍCIO)
        // ==========================================
        function getHomeHTML() {
            const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 4);

            return `
            <div class="page-fade">
                <!-- HERO SECTION EDITORIAL (Inspirado na Ref 1 & 2) -->
                <section class="relative bg-sand-100 overflow-hidden">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                            
                            <!-- Texto Esquerda -->
                            <div class="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
                                <div class="inline-flex items-center gap-3">
                                    <span class="w-8 h-[1px] bg-clay"></span>
                                    <span class="text-xs tracking-[0.22em] uppercase text-clay font-semibold">Saboaria & Cosmética Natural</span>
                                </div>

                                <h1 class="font-serif text-5xl sm:text-6xl lg:text-[68px] text-espresso leading-[0.98] tracking-tight font-medium">
                                    PURO.<br>
                                    SIMPLES.<br>
                                    <span class="italic font-normal text-moss">Feito para a pele.</span>
                                </h1>

                                <!-- Onda decorativa sutil (Ref 2) -->
                                <svg class="w-24 h-3 text-lavender-dark" viewBox="0 0 100 12" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M2 6C10 1 18 11 26 6C34 1 42 11 50 6C58 1 66 11 74 6C82 1 90 11 98 6" stroke-linecap="round"/>
                                </svg>

                                <p class="text-base sm:text-lg text-espresso-muted max-w-lg leading-relaxed font-normal">
                                    Sabonetes em barra, líquidos e óleos corporais produzidos artesanalmente em pequenos lotes, utilizando apenas óleos vegetais prensados a frio, argilas minerais e óleos essenciais puros.
                                </p>

                                <div class="flex flex-wrap items-center gap-4 pt-2">
                                    <button onclick="navigateTo('produtos')" class="px-8 py-4 rounded-xl bg-moss hover:bg-moss-dark text-sand-100 text-xs tracking-[0.18em] uppercase font-semibold transition-all duration-300 inline-flex items-center gap-3 shadow-sm hover:shadow-md">
                                        <span>Explorar Coleção</span>
                                        <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                                    </button>
                                    <button onclick="navigateTo('sobre')" class="px-7 py-4 rounded-xl border border-espresso/20 hover:border-clay hover:text-clay text-espresso text-xs tracking-[0.16em] uppercase font-semibold transition-colors">
                                        Nosso Processo
                                    </button>
                                </div>
                            </div>

                            <!-- Composição Fotográfica Direita (Inspiração Lumière) -->
                            <div class="lg:col-span-6 relative">
                                <div class="relative rounded-[2rem] overflow-hidden shadow-xl aspect-[4/4.3] bg-sand-200">
                                    <img 
                                        src="assets/Lavanda%20%26%20Argila%20Roxa.jpeg" 
                                        alt="Sabonetes artesanais naturais sobre pedra com flores secas" 
                                        class="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                                    >
                                    <div class="absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent"></div>
                                </div>

                                <!-- Card Flutuante Produto Destaque -->
                                <div onclick="openProductDetail('sab-liq-verbena-oliva')" class="cursor-pointer hidden sm:flex items-center gap-3.5 bg-sand-50/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-espresso/10 absolute -left-6 bottom-10 max-w-xs hover:-translate-y-1 transition-transform">
                                    <img src="assets/Sabonete%20Li%CC%81quido%20Bota%CC%82nico%20Verbena%20%26%20Oliva.jpeg" alt="Sabonete Líquido Verbena & Oliva" class="w-14 h-14 rounded-xl object-cover">
                                    <div>
                                        <span class="text-[10px] uppercase tracking-widest text-clay font-semibold">Linha Botânica</span>
                                        <p class="font-serif text-base font-semibold text-espresso leading-tight">Verbena & Oliva</p>
                                        <p class="text-xs text-espresso-muted mt-0.5">R$ 58,00 • Ver detalhes →</p>
                                    </div>
                                </div>

                                <!-- Selo Circular Artesanal (Ref 1) -->
                                <div class="absolute -bottom-5 right-4 sm:right-8 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-sand-100/95 backdrop-blur-sm border border-espresso/20 shadow-md flex items-center justify-center p-2">
                                    <svg class="w-full h-full spin-slow text-espresso" viewBox="0 0 100 100">
                                        <defs>
                                            <path id="circlePath" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"/>
                                        </defs>
                                        <text font-size="8.2" font-weight="600" letter-spacing="2.4" fill="currentColor">
                                            <textPath href="#circlePath" startOffset="0%">
                                                FEITO À MÃO • 100% NATURAL •
                                            </textPath>
                                        </text>
                                    </svg>
                                    <i data-lucide="sprout" class="w-6 h-6 text-moss absolute stroke-[1.5]"></i>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <!-- FAIXA LAVANDA DE PILARES (Inspirado na faixa lilás da Ref 2 - Moss & Mellow) -->
                <section class="bg-lavender py-6 sm:py-7 border-y border-espresso/10">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                            <div class="flex items-center justify-center gap-3.5">
                                <div class="w-10 h-10 rounded-full border border-espresso/40 flex items-center justify-center shrink-0">
                                    <i data-lucide="leaf" class="w-4 h-4 text-espresso stroke-[1.5]"></i>
                                </div>
                                <span class="text-xs tracking-[0.16em] uppercase font-semibold text-espresso">100% Base Vegetal</span>
                            </div>
                            <div class="flex items-center justify-center gap-3.5">
                                <div class="w-10 h-10 rounded-full border border-espresso/40 flex items-center justify-center shrink-0">
                                    <i data-lucide="recycle" class="w-4 h-4 text-espresso stroke-[1.5]"></i>
                                </div>
                                <span class="text-xs tracking-[0.16em] uppercase font-semibold text-espresso">Baixo Impacto</span>
                            </div>
                            <div class="flex items-center justify-center gap-3.5">
                                <div class="w-10 h-10 rounded-full border border-espresso/40 flex items-center justify-center shrink-0">
                                    <i data-lucide="droplet" class="w-4 h-4 text-espresso stroke-[1.5]"></i>
                                </div>
                                <span class="text-xs tracking-[0.16em] uppercase font-semibold text-espresso">Fórmulas Gentis</span>
                            </div>
                            <div class="flex items-center justify-center gap-3.5">
                                <div class="w-10 h-10 rounded-full border border-espresso/40 flex items-center justify-center shrink-0">
                                    <i data-lucide="heart" class="w-4 h-4 text-espresso stroke-[1.5]"></i>
                                </div>
                                <span class="text-xs tracking-[0.16em] uppercase font-semibold text-espresso">Cruelty-Free</span>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- SEÇÃO: OS MELHORES INGREDIENTES DA NATUREZA (Inspirado na Ref 1 - Lumière) -->
                <section class="py-16 sm:py-24 bg-sand-50">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
                            <div>
                                <span class="text-xs tracking-[0.2em] uppercase text-clay font-semibold block mb-2">Transparência Botânica</span>
                                <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso font-medium">
                                    Os melhores ingredientes da natureza
                                </h2>
                            </div>
                            <button onclick="navigateTo('ingredientes')" class="text-xs tracking-[0.16em] uppercase font-semibold text-moss hover:text-clay inline-flex items-center gap-2 transition-colors">
                                <span>Conhecer guia completo</span>
                                <i data-lucide="arrow-right" class="w-4 h-4"></i>
                            </button>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            ${INGREDIENTS_GUIDE.map(item => `
                                <div class="group bg-sand-100 rounded-3xl p-5 border border-espresso/5 hover:border-espresso/15 transition-all duration-300 flex flex-col">
                                    <div class="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-sand-200">
                                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                    </div>
                                    <div class="w-9 h-9 rounded-full border border-espresso/20 flex items-center justify-center text-moss mb-3">
                                        <i data-lucide="${item.icon}" class="w-4 h-4 stroke-[1.5]"></i>
                                    </div>
                                    <h3 class="font-serif text-xl font-semibold text-espresso uppercase tracking-wide">${item.name}</h3>
                                    <p class="text-[11px] italic text-espresso-subtle mb-2.5">${item.latin}</p>
                                    <p class="text-sm text-espresso-muted leading-relaxed">
                                        ${item.shortDesc}
                                    </p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- SEÇÃO: PEQUENOS RITUAIS (Produtos em Destaque - Estilo Ref 2) -->
                <section class="py-16 sm:py-24 bg-sand-100 border-t border-espresso/10">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                            <div class="space-y-3">
                                <span class="w-10 h-[1.5px] bg-clay block"></span>
                                <h2 class="font-serif text-4xl sm:text-5xl text-espresso font-medium leading-tight">
                                    Pequenos rituais,<br><span class="italic font-normal">cuidado verdadeiro.</span>
                                </h2>
                            </div>
                            <div class="flex flex-wrap gap-2">
                                <button onclick="openCatalogWithFilter('sabonetes')" class="px-4 py-2 rounded-full bg-sand-200 hover:bg-moss hover:text-sand-100 text-xs uppercase tracking-wider font-medium transition-colors">Sabonetes</button>
                                <button onclick="openCatalogWithFilter('oleos')" class="px-4 py-2 rounded-full bg-sand-200 hover:bg-moss hover:text-sand-100 text-xs uppercase tracking-wider font-medium transition-colors">Óleos</button>
                                <button onclick="openCatalogWithFilter('kits')" class="px-4 py-2 rounded-full bg-sand-200 hover:bg-moss hover:text-sand-100 text-xs uppercase tracking-wider font-medium transition-colors">Kits</button>
                                <button onclick="openCatalogWithFilter('acessorios')" class="px-4 py-2 rounded-full bg-sand-200 hover:bg-moss hover:text-sand-100 text-xs uppercase tracking-wider font-medium transition-colors">Acessórios</button>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                            ${featuredProducts.map(product => `
                                <div class="group bg-sand-50 rounded-3xl overflow-hidden border border-espresso/10 hover:shadow-lg transition-all duration-300 flex flex-col">
                                    <div onclick="openProductDetail('${product.id}')" class="cursor-pointer relative aspect-square overflow-hidden bg-sand-200 ${product.category === 'oleos' ? 'oil-product-image-frame' : ''}">
                                        <img src="${product.image}" alt="${product.name}" class="${product.category === 'oleos' ? 'oil-product-image' : 'w-full h-full'} object-cover group-hover:scale-105 transition-transform duration-500">
                                        <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-sand-50/90 backdrop-blur-xs text-[10px] tracking-[0.14em] uppercase font-semibold text-espresso">
                                            ${product.subcategory}
                                        </span>
                                    </div>
                                    <div class="p-5 flex-grow flex flex-col justify-between space-y-4">
                                        <div onclick="openProductDetail('${product.id}')" class="cursor-pointer">
                                            <h3 class="font-serif text-xl font-semibold text-espresso group-hover:text-clay transition-colors leading-snug">
                                                ${product.shortName}
                                            </h3>
                                            <p class="text-xs text-espresso-muted mt-1 line-clamp-2">${product.aroma}</p>
                                        </div>
                                        <div class="flex items-center justify-between pt-2 border-t border-espresso/10">
                                            <span class="font-semibold text-base text-espresso">${formatCurrency(product.price)}</span>
                                            <button onclick="openProductDetail('${product.id}')" class="w-9 h-9 rounded-full bg-lavender hover:bg-moss hover:text-sand-100 text-espresso flex items-center justify-center transition-colors" title="Ver detalhes">
                                                <i data-lucide="arrow-right" class="w-4 h-4"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <div class="text-center mt-12">
                            <button onclick="navigateTo('produtos')" class="px-8 py-4 rounded-xl bg-clay hover:bg-clay-dark text-sand-100 text-xs tracking-[0.18em] uppercase font-semibold transition-all shadow-sm">
                                Ver Catálogo Completo (${PRODUCTS.length} Produtos)
                            </button>
                        </div>
                    </div>
                </section>

                <!-- BANNER EDITORIAL SECUNDÁRIO (Inspirado na parte inferior da Ref 1 & 2) -->
                <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
                    <div class="rounded-[2.2rem] overflow-hidden bg-clay text-sand-100 grid grid-cols-1 lg:grid-cols-12 shadow-lg">
                        <div class="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
                            <span class="text-xs tracking-[0.2em] uppercase text-sand-200/80 font-medium">Saboaria Lenta & Consciente</span>
                            <h2 class="font-serif text-4xl sm:text-5xl leading-[1.05] font-medium">
                                Uma pele saudável começa com o <span class="italic font-normal">essencial.</span>
                            </h2>
                            <p class="text-sm sm:text-base text-sand-100/90 leading-relaxed max-w-md">
                                Cada barra leva 30 dias de cura natural antes de chegar até você. Respeitamos o ritmo das plantas, evitando conservantes agressivos e embalagens plásticas descartáveis.
                            </p>
                            <div class="pt-2 flex flex-wrap gap-4">
                                <button onclick="navigateTo('sobre')" class="px-7 py-3.5 rounded-full border border-sand-100/60 hover:bg-sand-100 hover:text-espresso text-xs tracking-[0.16em] uppercase font-semibold transition-all">
                                    Ler Nossa História
                                </button>
                                <button onclick="navigateTo('contato')" class="px-7 py-3.5 rounded-full bg-espresso/30 hover:bg-espresso/50 text-sand-100 text-xs tracking-[0.16em] uppercase font-semibold transition-all">
                                    Encomendas & Brindes
                                </button>
                            </div>
                        </div>
                        <div class="lg:col-span-6 min-h-[300px] sm:min-h-[400px]">
                            <img 
                                src="assets/Saboaria%20Lenta.jpeg" 
                                alt="Sabonetes artesanais decorados com flores e ervas" 
                                class="w-full h-full object-cover"
                            >
                        </div>
                    </div>
                </section>
            </div>
            `;
        }

        // ==========================================
        // 2. PÁGINA PRODUTOS (CATÁLOGO + FILTROS)
        // ==========================================
        function getProductsHTML() {
            const filters = [
                { id: 'todos', label: 'Todos os Produtos', count: PRODUCTS.length },
                { id: 'sabonetes', label: 'Sabonetes (Barra & Líquido)', count: PRODUCTS.filter(p => p.category === 'sabonetes').length },
                { id: 'oleos', label: 'Óleos Corporais', count: PRODUCTS.filter(p => p.category === 'oleos').length },
                { id: 'kits', label: 'Kits & Presentes', count: PRODUCTS.filter(p => p.category === 'kits').length },
                { id: 'acessorios', label: 'Acessórios para Banho', count: PRODUCTS.filter(p => p.category === 'acessorios').length },
            ];

            const filteredProducts = state.selectedCategory === 'todos' 
                ? PRODUCTS 
                : PRODUCTS.filter(p => p.category === state.selectedCategory);

            return `
            <div class="page-fade max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <!-- Cabeçalho do Catálogo -->
                <div class="text-center max-w-2xl mx-auto space-y-4 mb-12">
                    <span class="text-xs tracking-[0.22em] uppercase text-clay font-semibold">Coleção Botânica</span>
                    <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-medium">
                        Nossos Produtos Artesanais
                    </h1>
                    <p class="text-sm sm:text-base text-espresso-muted leading-relaxed">
                        Clique na fotografia de qualquer produto para explorar sua composição botânica completa, benefícios terapêuticos e modo de uso.
                    </p>
                </div>

                <!-- Barra de Filtros -->
                <div class="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
                    ${filters.map(f => {
                        const isActive = state.selectedCategory === f.id;
                        return `
                        <button 
                            onclick="setCatalogFilter('${f.id}')" 
                            class="px-5 py-2.5 rounded-full text-xs tracking-[0.12em] uppercase font-semibold transition-all duration-200 inline-flex items-center gap-2 ${
                                isActive 
                                ? 'bg-moss text-sand-100 shadow-sm' 
                                : 'bg-sand-200/80 text-espresso hover:bg-sand-300/70'
                            }">
                            <span>${f.label}</span>
                            <span class="text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-sand-100/20 text-sand-100' : 'bg-espresso/10 text-espresso-muted'}">${f.count}</span>
                        </button>
                        `;
                    }).join('')}
                </div>

                <!-- Galeria de Produtos (Grid 3 colunas) -->
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${filteredProducts.map(product => `
                        <article class="group bg-sand-50 rounded-[1.75rem] overflow-hidden border border-espresso/10 hover:border-espresso/25 hover:shadow-xl transition-all duration-300 flex flex-col">
                            <!-- Foto Clicável -> Abre Página de Detalhes -->
                            <div onclick="openProductDetail('${product.id}')" class="cursor-pointer relative aspect-[4/3.6] overflow-hidden bg-sand-200 ${product.category === 'oleos' ? 'oil-product-image-frame' : ''}">
                                <img 
                                    src="${product.image}" 
                                    alt="${product.name}" 
                                    class="${product.category === 'oleos' ? 'oil-product-image' : 'w-full h-full'} object-cover group-hover:scale-105 transition-transform duration-700"
                                >
                                <div class="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/10 transition-colors flex items-center justify-center">
                                    <span class="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 px-4 py-2 rounded-full bg-sand-50/95 text-espresso text-xs tracking-wider uppercase font-semibold shadow-md">
                                        Ver Composição & Benefícios
                                    </span>
                                </div>
                                <span class="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-sand-50/95 backdrop-blur-xs text-[10px] tracking-[0.15em] uppercase font-semibold text-moss shadow-xs">
                                    ${product.subcategory}
                                </span>
                            </div>

                            <!-- Informações do Card -->
                            <div class="p-6 flex-grow flex flex-col justify-between space-y-5">
                                <div onclick="openProductDetail('${product.id}')" class="cursor-pointer space-y-2">
                                    <div class="flex items-center justify-between text-[11px] text-espresso-subtle uppercase tracking-wider">
                                        <span>${product.weight}</span>
                                    </div>
                                    <h2 class="font-serif text-2xl font-semibold text-espresso group-hover:text-clay transition-colors leading-snug">
                                        ${product.name}
                                    </h2>
                                    <p class="text-sm text-espresso-muted leading-relaxed line-clamp-2">
                                        ${product.aroma}
                                    </p>
                                </div>

                                <div class="pt-4 border-t border-espresso/10 flex items-center justify-between gap-3">
                                    <div>
                                        <span class="text-[10px] uppercase tracking-widest text-espresso-subtle block">Valor unitário</span>
                                        <span class="font-serif text-2xl font-semibold text-espresso">${formatCurrency(product.price)}</span>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <button onclick="openProductDetail('${product.id}')" class="px-4 py-2.5 rounded-xl border border-espresso/20 hover:border-espresso text-xs uppercase tracking-wider font-semibold text-espresso transition-colors">
                                            Detalhes
                                        </button>
                                        <button onclick="addToCart('${product.id}', 1)" class="p-2.5 rounded-xl bg-moss hover:bg-moss-dark text-sand-100 transition-colors shadow-xs" title="Adicionar à sacola">
                                            <i data-lucide="plus" class="w-4 h-4"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </div>
            `;
        }

        function setCatalogFilter(category) {
            state.selectedCategory = category;
            renderPage('produtos');
        }

        // ==========================================
        // 3. PÁGINA DE DETALHES DO PRODUTO
        // ==========================================
        function getProductDetailHTML(productId) {
            const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
            const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

            return `
            <div class="page-fade max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                <!-- Breadcrumb & Voltar -->
                <div class="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-espresso/10">
                    <button onclick="navigateTo('produtos')" class="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold text-espresso hover:text-clay transition-colors">
                        <i data-lucide="arrow-left" class="w-4 h-4"></i>
                        <span>Voltar para o Catálogo</span>
                    </button>
                    <div class="text-xs text-espresso-subtle">
                        Produtos / <span class="text-espresso font-medium">${product.subcategory}</span> / ${product.shortName}
                    </div>
                </div>

                <!-- Grid Principal do Produto -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    
                    <!-- Coluna Esquerda: Fotografia -->
                    <div class="lg:col-span-6 space-y-4">
                        <div class="relative rounded-[2rem] overflow-hidden bg-sand-200 aspect-square shadow-md border border-espresso/10 ${product.category === 'oleos' ? 'oil-product-image-frame' : ''}">
                            <img src="${product.image}" alt="${product.name}" class="${product.category === 'oleos' ? 'oil-product-image' : 'w-full h-full'} object-cover">
                            <div class="absolute top-5 left-5 flex flex-wrap gap-2">
                                ${product.badges.map(b => `
                                    <span class="px-3.5 py-1.5 rounded-full bg-sand-50/95 backdrop-blur-xs text-[10px] tracking-[0.14em] uppercase font-semibold text-moss shadow-xs">
                                        ${b}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <!-- Coluna Direita: Informações, Benefícios & Composição -->
                    <div class="lg:col-span-6 space-y-7">
                        <div class="space-y-3">
                            <span class="text-xs tracking-[0.2em] uppercase text-clay font-semibold">${product.subcategory} • ${product.weight}</span>
                            <h1 class="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso font-medium leading-tight">
                                ${product.name}
                            </h1>
                            <p class="font-serif text-3xl font-semibold text-moss pt-1">
                                ${formatCurrency(product.price)}
                            </p>
                        </div>

                        <p class="text-sm sm:text-base text-espresso-muted italic border-l-2 border-clay pl-4 py-1">
                            "${product.aroma}"
                        </p>

                        <!-- Controles de Compra / Encomenda -->
                        <div class="p-5 rounded-2xl bg-sand-100 border border-espresso/10 space-y-4">
                            <div class="flex flex-wrap items-center gap-4">
                                <!-- Seletor Quantidade -->
                                <div class="inline-flex items-center rounded-xl border border-espresso/20 bg-sand-50">
                                    <button onclick="updateDetailQty(-1)" class="px-3.5 py-3 text-espresso hover:text-clay transition-colors" aria-label="Diminuir quantidade">
                                        <i data-lucide="minus" class="w-4 h-4"></i>
                                    </button>
                                    <span id="detail-qty-display" class="px-4 font-semibold text-sm text-espresso">${state.productDetailQty}</span>
                                    <button onclick="updateDetailQty(1)" class="px-3.5 py-3 text-espresso hover:text-clay transition-colors" aria-label="Aumentar quantidade">
                                        <i data-lucide="plus" class="w-4 h-4"></i>
                                    </button>
                                </div>

                                <!-- Botão Adicionar à Sacola -->
                                <button onclick="addToCart('${product.id}', state.productDetailQty)" class="flex-grow py-3.5 px-6 rounded-xl bg-moss hover:bg-moss-dark text-sand-100 text-xs tracking-[0.16em] uppercase font-semibold transition-all flex items-center justify-center gap-2 shadow-sm">
                                    <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                                    <span>Adicionar à Sacola</span>
                                </button>
                            </div>

                            <!-- Botão Encomendar Diretamente -->
                            <button onclick="orderProductDirectly('${product.id}')" class="w-full py-3 px-5 rounded-xl border border-clay text-clay hover:bg-clay hover:text-sand-100 text-xs tracking-[0.15em] uppercase font-semibold transition-all flex items-center justify-center gap-2">
                                <i data-lucide="send" class="w-3.5 h-3.5"></i>
                                <span>Encomendar este produto agora</span>
                            </button>
                        </div>

                        <!-- Bloco: Benefícios para a Pele -->
                        <div class="space-y-3 pt-2">
                            <div class="flex items-center gap-2.5">
                                <div class="w-8 h-8 rounded-full bg-lavender flex items-center justify-center text-espresso">
                                    <i data-lucide="sparkles" class="w-4 h-4 stroke-[1.6]"></i>
                                </div>
                                <h2 class="font-serif text-2xl font-semibold text-espresso">Benefícios & Experiência Sensorial</h2>
                            </div>
                            <p class="text-sm sm:text-base text-espresso-muted leading-relaxed">
                                ${product.benefits}
                            </p>
                        </div>

                        <!-- Bloco: Composição Natural -->
                        <div class="p-6 rounded-2xl bg-sand-50 border border-espresso/10 space-y-4">
                            <div class="flex items-center gap-2.5">
                                <div class="w-8 h-8 rounded-full bg-moss/15 flex items-center justify-center text-moss">
                                    <i data-lucide="sprout" class="w-4 h-4 stroke-[1.6]"></i>
                                </div>
                                <h2 class="font-serif text-2xl font-semibold text-espresso">Composição & Ingredientes Naturais</h2>
                            </div>
                            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                ${product.ingredients.map(ing => `
                                    <li class="flex items-start gap-2 text-sm text-espresso-muted">
                                        <i data-lucide="check" class="w-4 h-4 text-moss shrink-0 mt-0.5"></i>
                                        <span>${ing}</span>
                                    </li>
                                `).join('')}
                            </ul>
                            <p class="text-[11px] text-espresso-subtle pt-2 border-t border-espresso/10">
                                Livre de sulfatos (SLS/SLES), parabenos, petrolatos, corantes artificiais e fragrâncias sintéticas.
                            </p>
                        </div>

                        <!-- Bloco: Modo de Uso -->
                        <div class="space-y-2">
                            <h3 class="text-xs tracking-[0.16em] uppercase font-semibold text-espresso">Modo de Uso & Conservação</h3>
                            <p class="text-sm text-espresso-muted leading-relaxed">${product.usage}</p>
                        </div>
                    </div>
                </div>

                <!-- Produtos Relacionados -->
                <div class="mt-20 pt-14 border-t border-espresso/10">
                    <h2 class="font-serif text-3xl text-espresso font-medium mb-8">Complete seu ritual de banho</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        ${related.map(rel => `
                            <div onclick="openProductDetail('${rel.id}')" class="cursor-pointer group bg-sand-50 rounded-2xl p-4 border border-espresso/10 hover:border-espresso/25 transition-all flex items-center gap-4">
                                <span class="w-20 h-20 rounded-xl overflow-hidden bg-sand-200 shrink-0 ${rel.category === 'oleos' ? 'oil-product-image-frame' : ''}">
                                    <img src="${rel.image}" alt="${rel.name}" class="${rel.category === 'oleos' ? 'oil-product-image' : 'w-full h-full'} object-cover group-hover:scale-105 transition-transform">
                                </span>
                                <div>
                                    <span class="text-[10px] uppercase tracking-wider text-clay font-semibold">${rel.subcategory}</span>
                                    <h3 class="font-serif text-lg font-semibold text-espresso group-hover:text-clay transition-colors leading-snug">${rel.shortName}</h3>
                                    <p class="text-sm font-medium text-espresso-muted mt-1">${formatCurrency(rel.price)}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            `;
        }

        function updateDetailQty(delta) {
            state.productDetailQty = Math.max(1, state.productDetailQty + delta);
            const display = document.getElementById('detail-qty-display');
            if (display) display.textContent = state.productDetailQty;
        }

        function orderProductDirectly(productId) {
            const product = PRODUCTS.find(p => p.id === productId);
            if (!product) return;
            const summary = `${state.productDetailQty}x ${product.name} (${formatCurrency(product.price * state.productDetailQty)})`;
            navigateTo('contato', { prefillOrder: summary });
        }

        // ==========================================
        // 4. PÁGINA INGREDIENTES NATURAIS
        // ==========================================
        function getIngredientsPageHTML() {
            return `
            <div class="page-fade max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
                <div class="text-center max-w-3xl mx-auto space-y-4">
                    <span class="text-xs tracking-[0.22em] uppercase text-clay font-semibold">Farmácia da Natureza</span>
                    <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-medium">
                        O que colocamos em cada fórmula
                    </h1>
                    <p class="text-sm sm:text-base text-espresso-muted leading-relaxed">
                        Acreditamos que tudo o que toca a sua pele é absorvido pelo seu corpo. Por isso, trabalhamos apenas com matérias-primas botânicas rastreáveis, prensadas a frio e colhidas de forma sustentável.
                    </p>
                </div>

                <!-- Grid Detalhado dos Ingredientes -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${INGREDIENTS_GUIDE.map(item => `
                        <div class="bg-sand-50 rounded-3xl p-6 sm:p-8 border border-espresso/10 flex flex-col sm:flex-row gap-6 items-center">
                            <img src="${item.image}" alt="${item.name}" class="w-full sm:w-44 h-44 rounded-2xl object-cover shrink-0">
                            <div class="space-y-2.5">
                                <span class="text-xs italic text-clay font-medium">${item.latin}</span>
                                <h2 class="font-serif text-2xl font-semibold text-espresso">${item.name}</h2>
                                <p class="text-sm text-espresso font-medium">${item.shortDesc}</p>
                                <p class="text-xs sm:text-sm text-espresso-muted leading-relaxed">${item.details}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- Seção: O que NUNCA usamos -->
                <div class="bg-lavender/60 rounded-[2rem] p-8 sm:p-12 border border-espresso/10">
                    <div class="max-w-3xl mx-auto text-center space-y-3 mb-10">
                        <span class="text-xs tracking-[0.18em] uppercase text-espresso font-semibold">Compromisso Limpo</span>
                        <h2 class="font-serif text-3xl sm:text-4xl text-espresso font-medium">O que deixamos de fora</h2>
                        <p class="text-sm text-espresso-muted">Nossas fórmulas são 100% livres de substâncias sintéticas agressivas à pele e aos oceanos.</p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="bg-sand-50/90 p-5 rounded-2xl text-center space-y-2">
                            <i data-lucide="ban" class="w-6 h-6 text-clay mx-auto stroke-[1.5]"></i>
                            <h3 class="font-serif text-lg font-semibold">Sem Sulfatos</h3>
                            <p class="text-xs text-espresso-muted">Nada de detergentes agressivos que removem a proteção natural da pele.</p>
                        </div>
                        <div class="bg-sand-50/90 p-5 rounded-2xl text-center space-y-2">
                            <i data-lucide="ban" class="w-6 h-6 text-clay mx-auto stroke-[1.5]"></i>
                            <h3 class="font-serif text-lg font-semibold">Sem Parabenos</h3>
                            <p class="text-xs text-espresso-muted">Conservação natural com vitamina E e extratos antioxidantes.</p>
                        </div>
                        <div class="bg-sand-50/90 p-5 rounded-2xl text-center space-y-2">
                            <i data-lucide="ban" class="w-6 h-6 text-clay mx-auto stroke-[1.5]"></i>
                            <h3 class="font-serif text-lg font-semibold">Sem Essências Sintéticas</h3>
                            <p class="text-xs text-espresso-muted">Aroma autêntico proveniente apenas de óleos essenciais puros.</p>
                        </div>
                        <div class="bg-sand-50/90 p-5 rounded-2xl text-center space-y-2">
                            <i data-lucide="heart-off" class="w-6 h-6 text-clay mx-auto stroke-[1.5]"></i>
                            <h3 class="font-serif text-lg font-semibold">Zero Crueldade</h3>
                            <p class="text-xs text-espresso-muted">Nunca testamos em animais e não utilizamos gordura animal.</p>
                        </div>
                    </div>
                </div>
            </div>
            `;
        }

        // ==========================================
        // 5. PÁGINA QUEM SOMOS
        // ==========================================
        function getAboutHTML() {
            return `
            <div class="page-fade max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
                <!-- Bloco História -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div class="lg:col-span-6">
                        <div class="relative rounded-[2rem] overflow-hidden shadow-lg aspect-[4/4.5]">
                            <img 
                                src="assets/Aveia%20%26%20Mel%20Cru.jpeg" 
                                alt="Produção artesanal de sabonetes naturais" 
                                class="w-full h-full object-cover"
                            >
                        </div>
                    </div>
                    <div class="lg:col-span-6 space-y-6">
                        <span class="text-xs tracking-[0.22em] uppercase text-clay font-semibold">Nossa História</span>
                        <h1 class="font-serif text-4xl sm:text-5xl text-espresso font-medium leading-tight">
                            Resgatando a saboaria botânica feita sem pressa.
                        </h1>
                        <p class="text-base text-espresso-muted leading-relaxed">
                            A <strong>Terra & Flor Botânica</strong> nasceu do desejo de transformar o banho cotidiano em um momento de reconexão e cuidado genuíno. Cansadas de rótulos indecifráveis e embalagens plásticas descartáveis, começamos a estudar a saponificação ancestral a frio em nosso pequeno ateliê em São Paulo.
                        </p>
                        <p class="text-base text-espresso-muted leading-relaxed">
                            Diferente dos sabonetes industriais — que retiram a glicerina natural para vendê-la separadamente —, nossas barras mantêm toda a riqueza hidratante dos óleos de oliva, amêndoas, karité e coco, curando lentamente por 4 semanas antes de chegarem às suas mãos.
                        </p>
                        <div class="grid grid-cols-3 gap-4 pt-4 border-t border-espresso/10">
                            <div>
                                <span class="font-serif text-3xl font-semibold text-moss block">30 dias</span>
                                <span class="text-xs text-espresso-muted">Cura natural de cada barra</span>
                            </div>
                            <div>
                                <span class="font-serif text-3xl font-semibold text-moss block">100%</span>
                                <span class="text-xs text-espresso-muted">Ingredientes biodegradáveis</span>
                            </div>
                            <div>
                                <span class="font-serif text-3xl font-semibold text-moss block">Zero</span>
                                <span class="text-xs text-espresso-muted">Plástico nas embalagens</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 3 Passos do Nosso Processo -->
                <div class="bg-sand-100 rounded-[2rem] p-8 sm:p-14 border border-espresso/10">
                    <div class="text-center max-w-2xl mx-auto mb-12">
                        <span class="text-xs tracking-[0.2em] uppercase text-clay font-semibold">Do Ateliê ao Seu Banho</span>
                        <h2 class="font-serif text-3xl sm:text-4xl text-espresso font-medium mt-2">Como criamos cada lote</h2>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="space-y-3">
                            <span class="font-serif text-4xl italic text-clay">01.</span>
                            <h3 class="font-serif text-2xl font-semibold text-espresso">Seleção & Infusão</h3>
                            <p class="text-sm text-espresso-muted leading-relaxed">
                                Selecionamos ervas secas, argilas minerais e óleos vegetais de primeira prensagem para extrair o máximo de nutrientes botânicos.
                            </p>
                        </div>
                        <div class="space-y-3">
                            <span class="font-serif text-4xl italic text-clay">02.</span>
                            <h3 class="font-serif text-2xl font-semibold text-espresso">Saponificação a Frio</h3>
                            <p class="text-sm text-espresso-muted leading-relaxed">
                                Misturamos os ingredientes em baixas temperaturas para não degradar as vitaminas e os aromas delicados dos óleos essenciais.
                            </p>
                        </div>
                        <div class="space-y-3">
                            <span class="font-serif text-4xl italic text-clay">03.</span>
                            <h3 class="font-serif text-2xl font-semibold text-espresso">Corte Manual & Cura</h3>
                            <p class="text-sm text-espresso-muted leading-relaxed">
                                Cada bloco é cortado à mão, carimbado e descansado em prateleiras de madeira arejadas até atingir a suavidade ideal.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            `;
        }

        // ==========================================
        // 6. PÁGINA CONTATO & ENCOMENDAS
        // ==========================================
        function getContactHTML() {
            return `
            <div class="page-fade max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    <!-- Coluna Informações & Eventos -->
                    <div class="lg:col-span-5 space-y-8">
                        <div class="space-y-4">
                            <span class="text-xs tracking-[0.22em] uppercase text-clay font-semibold">Contato & Encomendas</span>
                            <h1 class="font-serif text-4xl sm:text-5xl text-espresso font-medium leading-tight">
                                Faça sua encomenda artesanal
                            </h1>
                            <p class="text-sm sm:text-base text-espresso-muted leading-relaxed">
                                Atendemos pedidos individuais, kits para presente e encomendas personalizadas para casamentos, maternidade, eventos e brindes corporativos com rótulo exclusivo.
                            </p>
                        </div>

                        <div class="p-6 rounded-3xl bg-sand-100 border border-espresso/10 space-y-5">
                            <div class="flex items-start gap-3.5">
                                <div class="w-10 h-10 rounded-full bg-moss/15 flex items-center justify-center text-moss shrink-0">
                                    <i data-lucide="gift" class="w-5 h-5 stroke-[1.5]"></i>
                                </div>
                                <div>
                                    <h3 class="font-serif text-xl font-semibold text-espresso">Lembrancinhas & Eventos</h3>
                                    <p class="text-xs sm:text-sm text-espresso-muted mt-1 leading-relaxed">
                                        Mini sabonetes artesanais embrulhados em papel semente ou tecido de algodão com tag personalizada. Pedido mínimo de 20 unidades.
                                    </p>
                                </div>
                            </div>

                            <div class="flex items-start gap-3.5 pt-4 border-t border-espresso/10">
                                <div class="w-10 h-10 rounded-full bg-clay/15 flex items-center justify-center text-clay shrink-0">
                                    <i data-lucide="truck" class="w-5 h-5 stroke-[1.5]"></i>
                                </div>
                                <div>
                                    <h3 class="font-serif text-xl font-semibold text-espresso">Entregas & Prazos</h3>
                                    <p class="text-xs sm:text-sm text-espresso-muted mt-1 leading-relaxed">
                                        Pronta entrega despachada em até 2 dias úteis. Encomendas personalizadas possuem prazo de 7 a 15 dias conforme quantidade.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-3 text-sm text-espresso-muted">
                            <p class="flex items-center gap-2.5"><i data-lucide="phone" class="w-4 h-4 text-moss"></i> WhatsApp Ateliê: <strong>(11) 98452-3190</strong></p>
                            <p class="flex items-center gap-2.5"><i data-lucide="mail" class="w-4 h-4 text-moss"></i> E-mail: <strong>contato@terraeFlorbotanica.com.br</strong></p>
                            <p class="flex items-center gap-2.5"><i data-lucide="map-pin" class="w-4 h-4 text-moss"></i> Retirada no Ateliê: Vila Madalena, São Paulo - SP</p>
                        </div>
                    </div>

                    <!-- Coluna Formulário de Encomenda -->
                    <div class="lg:col-span-7">
                        <div id="order-form-card" class="bg-sand-50 rounded-[2rem] p-6 sm:p-10 border border-espresso/10 shadow-sm">
                            <form id="order-form" onsubmit="handleOrderSubmit(event)" class="space-y-5">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label class="block text-xs uppercase tracking-wider font-semibold text-espresso mb-2">Seu Nome *</label>
                                        <input type="text" id="order-name" required placeholder="Ex: Mariana Oliveira" class="w-full px-4 py-3 rounded-xl bg-sand-100 border border-espresso/15 focus:border-moss focus:outline-none text-sm">
                                    </div>
                                    <div>
                                        <label class="block text-xs uppercase tracking-wider font-semibold text-espresso mb-2">WhatsApp / Telefone *</label>
                                        <input type="tel" id="order-phone" required placeholder="(11) 99999-9999" class="w-full px-4 py-3 rounded-xl bg-sand-100 border border-espresso/15 focus:border-moss focus:outline-none text-sm">
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label class="block text-xs uppercase tracking-wider font-semibold text-espresso mb-2">E-mail</label>
                                        <input type="email" id="order-email" placeholder="seuemail@exemplo.com" class="w-full px-4 py-3 rounded-xl bg-sand-100 border border-espresso/15 focus:border-moss focus:outline-none text-sm">
                                    </div>
                                    <div>
                                        <label class="block text-xs uppercase tracking-wider font-semibold text-espresso mb-2">Tipo de Encomenda</label>
                                        <select id="order-type" class="w-full px-4 py-3 rounded-xl bg-sand-100 border border-espresso/15 focus:border-moss focus:outline-none text-sm">
                                            <option value="Pedido Individual / Sacola">Pedido Individual / Sacola</option>
                                            <option value="Kit Presente">Kit Presente</option>
                                            <option value="Lembrancinhas / Eventos">Lembrancinhas para Eventos</option>
                                            <option value="Brindes Corporativos / Revenda">Brindes Corporativos / Revenda</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-xs uppercase tracking-wider font-semibold text-espresso mb-2">Produtos & Quantidades Desejadas *</label>
                                    <textarea id="order-items" rows="3" required placeholder="Descreva os sabonetes, óleos, kits ou acessórios que gostaria de encomendar..." class="w-full px-4 py-3 rounded-xl bg-sand-100 border border-espresso/15 focus:border-moss focus:outline-none text-sm">${state.prefilledOrderText}</textarea>
                                </div>

                                <div>
                                    <label class="block text-xs uppercase tracking-wider font-semibold text-espresso mb-2">Observações, CEP para Entrega ou Data do Evento</label>
                                    <textarea id="order-notes" rows="2" placeholder="Informe seu CEP para cálculo de frete ou detalhes de personalização..." class="w-full px-4 py-3 rounded-xl bg-sand-100 border border-espresso/15 focus:border-moss focus:outline-none text-sm"></textarea>
                                </div>

                                <button type="submit" class="w-full py-4 px-6 rounded-xl bg-moss hover:bg-moss-dark text-sand-100 text-xs tracking-[0.18em] uppercase font-semibold transition-all shadow-sm flex items-center justify-center gap-2">
                                    <span>Enviar Solicitação de Encomenda</span>
                                    <i data-lucide="check-circle" class="w-4 h-4"></i>
                                </button>
                            </form>

                            <!-- Tela de Sucesso após Envio -->
                            <div id="order-success-box" class="hidden text-center py-8 space-y-5">
                                <div class="w-16 h-16 rounded-full bg-moss/15 text-moss flex items-center justify-center mx-auto">
                                    <i data-lucide="check" class="w-8 h-8"></i>
                                </div>
                                <h3 class="font-serif text-3xl font-semibold text-espresso">Encomenda Recebida com Carinho!</h3>
                                <p id="order-confirmation-summary" class="text-sm text-espresso-muted max-w-md mx-auto leading-relaxed"></p>
                                <div class="pt-3 flex flex-wrap justify-center gap-3">
                                    <button onclick="resetOrderForm()" class="px-6 py-3 rounded-xl border border-espresso/20 text-xs uppercase tracking-wider font-semibold hover:bg-sand-200 transition-colors">
                                        Fazer Nova Solicitação
                                    </button>
                                    <button onclick="navigateTo('produtos')" class="px-6 py-3 rounded-xl bg-clay text-sand-100 text-xs uppercase tracking-wider font-semibold hover:bg-clay-dark transition-colors">
                                        Continuar Explorando
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            `;
        }

        function handleOrderSubmit(e) {
            e.preventDefault();
            const name = document.getElementById('order-name').value;
            const type = document.getElementById('order-type').value;
            const items = document.getElementById('order-items').value;

            document.getElementById('order-form').classList.add('hidden');
            const successBox = document.getElementById('order-success-box');
            successBox.classList.remove('hidden');

            document.getElementById('order-confirmation-summary').innerHTML = `
                Olá, <strong>${name}</strong>! Registramos sua solicitação de <strong>${type}</strong> referente a: <br>
                <span class="italic text-espresso">"${items}"</span>.<br><br>
                Nossa equipe artesanal entrará em contato pelo WhatsApp informado em breve para confirmar disponibilidade, frete e pagamento.
            `;

            // Limpa sacola se o pedido veio dela
            state.prefilledOrderText = '';
            lucide.createIcons();
            showToast('Solicitação enviada com sucesso!');
        }

        function resetOrderForm() {
            document.getElementById('order-form').reset();
            document.getElementById('order-form').classList.remove('hidden');
            document.getElementById('order-success-box').classList.add('hidden');
        }

        // ==========================================
        // GERENCIAMENTO DA SACOLA (CART DRAWER)
        // ==========================================
        function addToCart(productId, qty = 1) {
            const product = PRODUCTS.find(p => p.id === productId);
            if (!product) return;

            const existing = state.cart.find(item => item.productId === productId);
            if (existing) {
                existing.qty += qty;
            } else {
                state.cart.push({ productId, qty });
            }

            updateCartUI();
            showToast(`"${product.shortName}" adicionado à sacola`);
        }

        function changeCartItemQty(productId, delta) {
            const index = state.cart.findIndex(item => item.productId === productId);
            if (index === -1) return;

            state.cart[index].qty += delta;
            if (state.cart[index].qty <= 0) {
                state.cart.splice(index, 1);
            }
            updateCartUI();
        }

        function updateCartUI() {
            const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
            document.getElementById('cart-badge').textContent = totalItems;

            const container = document.getElementById('cart-items-container');
            const footer = document.getElementById('cart-footer');
            const subtotalEl = document.getElementById('cart-subtotal');

            if (state.cart.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                        <div class="w-16 h-16 rounded-full bg-sand-200 flex items-center justify-center text-espresso-subtle">
                            <i data-lucide="shopping-bag" class="w-7 h-7 stroke-[1.4]"></i>
                        </div>
                        <p class="font-serif text-2xl text-espresso">Sua sacola está vazia</p>
                        <p class="text-xs text-espresso-muted max-w-xs">Explore nossos sabonetes artesanais, óleos corporais e kits naturais.</p>
                        <button onclick="toggleCartDrawer(false); navigateTo('produtos')" class="mt-2 px-6 py-3 rounded-xl bg-moss text-sand-100 text-xs uppercase tracking-wider font-semibold">
                            Ver Produtos
                        </button>
                    </div>
                `;
                footer.classList.add('hidden');
            } else {
                let subtotal = 0;
                container.innerHTML = state.cart.map(item => {
                    const product = PRODUCTS.find(p => p.id === item.productId);
                    const itemTotal = product.price * item.qty;
                    subtotal += itemTotal;

                    return `
                    <div class="flex gap-3.5 p-3.5 rounded-2xl bg-sand-100 border border-espresso/10">
                        <span class="w-16 h-16 rounded-xl overflow-hidden bg-sand-200 shrink-0 ${product.category === 'oleos' ? 'oil-product-image-frame' : ''}">
                            <img src="${product.image}" alt="${product.name}" class="${product.category === 'oleos' ? 'oil-product-image' : 'w-full h-full'} object-cover">
                        </span>
                        <div class="flex-grow">
                            <h4 class="font-serif text-base font-semibold text-espresso leading-tight">${product.shortName}</h4>
                            <p class="text-xs text-espresso-muted mt-0.5">${formatCurrency(product.price)} un.</p>
                            <div class="flex items-center justify-between mt-2.5">
                                <div class="inline-flex items-center rounded-lg bg-sand-50 border border-espresso/15">
                                    <button onclick="changeCartItemQty('${product.id}', -1)" class="px-2 py-1 text-xs hover:text-clay">-</button>
                                    <span class="px-2.5 text-xs font-semibold">${item.qty}</span>
                                    <button onclick="changeCartItemQty('${product.id}', 1)" class="px-2 py-1 text-xs hover:text-clay">+</button>
                                </div>
                                <span class="text-sm font-semibold text-espresso">${formatCurrency(itemTotal)}</span>
                            </div>
                        </div>
                    </div>
                    `;
                }).join('');

                subtotalEl.textContent = formatCurrency(subtotal);
                footer.classList.remove('hidden');
            }

            lucide.createIcons();
        }

        function toggleCartDrawer(open) {
            const overlay = document.getElementById('cart-overlay');
            const drawer = document.getElementById('cart-drawer');

            if (open) {
                overlay.classList.remove('hidden');
                setTimeout(() => {
                    overlay.classList.remove('opacity-0');
                    drawer.classList.remove('translate-x-full');
                }, 10);
            } else {
                overlay.classList.add('opacity-0');
                drawer.classList.add('translate-x-full');
                setTimeout(() => {
                    overlay.classList.add('hidden');
                }, 300);
            }
        }

        function checkoutFromCart() {
            const lines = state.cart.map(item => {
                const p = PRODUCTS.find(prod => prod.id === item.productId);
                return `• ${item.qty}x ${p.name} (${formatCurrency(p.price * item.qty)})`;
            });
            const total = state.cart.reduce((sum, item) => {
                const p = PRODUCTS.find(prod => prod.id === item.productId);
                return sum + (p.price * item.qty);
            }, 0);

            const orderSummary = `${lines.join('\n')}\n\nSubtotal Estimado: ${formatCurrency(total)}`;
            toggleCartDrawer(false);
            navigateTo('contato', { prefillOrder: orderSummary });
        }

        // ==========================================
        // UTILITÁRIOS
        // ==========================================
        function formatCurrency(value) {
            return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        }

        let toastTimeout;
        function showToast(message) {
            const toast = document.getElementById('toast-notification');
            const msgEl = document.getElementById('toast-message');
            msgEl.textContent = message;

            toast.classList.remove('translate-y-24', 'opacity-0');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 3000);
        }
