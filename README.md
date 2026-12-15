# Terra & Flor Botânica

Vitrine digital para uma marca fictícia de saboaria artesanal e cosméticos naturais. O site apresenta os produtos, seus ingredientes e benefícios, além de oferecer navegação por categorias e um fluxo para montar encomendas.

## Funcionalidades

- Página inicial com apresentação da marca e produtos em destaque.
- Catálogo de produtos com informações, ingredientes e benefícios.
- Seção dedicada aos ingredientes naturais.
- Navegação adaptada para dispositivos móveis.
- Carrinho para reunir produtos e gerar um resumo da encomenda.
- Área de contato e encomendas.

## Tecnologias

- HTML
- Tailwind CSS via CDN
- CSS
- JavaScript
- Lucide para ícones
- Google Fonts

## Estrutura do projeto

```text
.
├── index.html
├── assets/                         # Imagens dos produtos
├── css/
│   └── styles.css                  # Estilos personalizados e animações
└── js/
    ├── script.js                   # Dados dos produtos e interações
    └── tailwind.config.js          # Cores e fontes personalizadas do Tailwind
```

## Como executar

Não é necessário instalar dependências ou compilar o projeto. Você pode abrir o `index.html` diretamente no navegador.

Para executar usando um servidor local com Python 3:

```bash
python3 -m http.server 8000
```

Depois, acesse [http://localhost:8000](http://localhost:8000).

O Tailwind CSS, os ícones e as fontes são carregados por CDN; é necessária conexão com a internet para carregá-los.
