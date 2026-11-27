# É SÓ CRIART — site institucional

Site para **www.esocriart.com.br**, com identidade visual extraída da logotipo
(fundo grafite escuro + dourado metálico), focado em personalizados (sublimação)
e impressão 3D.

## Estrutura

```
index.html          → página única (todas as seções)
css/style.css       → estilos e identidade visual
js/config.js        → CONFIGURAÇÃO: WhatsApp e links das lojas
js/main.js          → menu, animações, formulário → WhatsApp
assets/             → logo e imagens de exemplo
robots.txt          → pronto para indexação no Google
sitemap.xml         → mapa do site
```

## 1. Configurar (obrigatório)

Abra `js/config.js` e troque:

| Campo           | O que colocar                                                |
| --------------- | ------------------------------------------------------------ |
| `whatsapp`      | seu número com 55 + DDD, só dígitos. Ex.: `"5511987654321"`  |
| `whatsappLabel` | como o número aparece no rodapé. Ex.: `"(11) 98765-4321"`    |
| `shopee`        | URL completa da sua loja na Shopee (opcional; deixe vazio até ter o link) |
| `mercadolivre`  | URL completa da sua loja no Mercado Livre (opcional; deixe vazio até ter o link) |

Os links de contato e redes sociais são preenchidos pela configuração. Links de marketplace ficam inativos enquanto estiverem vazios.

## 2. Colocar no ar

1. Suba a pasta inteira no seu provedor de hospedagem (Hostinger, HostGator,
   cPanel, Netlify, Vercel, Cloudflare Pages — qualquer um serve, é site estático).
2. Aponte o domínio `www.esocriart.com.br` para a pasta onde está o `index.html`.
3. Ative **HTTPS/SSL** (Let's Encrypt, normalmente um clique no painel).
4. Envie o `sitemap.xml` no Google Search Console para acelerar a indexação.
5. Os botões das lojas ficam desativados até preencher os links reais em `js/config.js`; o aviso é ocultado automaticamente quando ambos estiverem configurados.

## 3. Personalizar o conteúdo

| O que trocar                     | Onde no `index.html`                          |
| -------------------------------- | --------------------------------------------- |
| Número/endereço no rodapé        | `<p id="footer-wa">` e as linhas de "Contato"   |
| CNPJ e endereço                  | rodapé, classe `footer-bottom`                  |
| Depoimentos                      | seção `#depoimentos`                            |
| Dicas do blog                    | seção `#dicas` (cada `<article class="tip">`)   |
| Imagens de exemplo               | substituir os arquivos em `assets/`             |
| Tempo de produção                | procurar por "24h" no texto                     |

## 4. Substituir as imagens de exemplo

As imagens em `assets/` são ilustrativas. Para usar fotos reais dos seus
produtos, mantenha **os mesmos nomes de arquivo** (ou atualize os `src`
no `index.html`). Recomendado: quadradas, mínimo 800×800 px, formato JPG
ou WebP.

Arquivos esperados:
`exemplo-caneca.jpg`, `exemplo-camiseta.jpg`, `exemplo-3d.jpg`,
`exemplo-caneca-3d.jpg`, `exemplo-azulejo.jpg`, `exemplo-kit.jpg`

## 5. SEO já preparado

- `<title>`, `meta description` e `og:` para compartilhamento em redes sociais
- Marcação semântica (`header`, `main`, `section`, `footer`)
- Textos com palavras-chave do nicho (personalizados, sublimação, impressão 3D)
- `robots.txt` e `sitemap.xml` prontos

## Próximos passos sugeridos (e-commerce)

Quando quiser vender direto no site, sem depender só dos marketplaces:

1. **Catálogo com preços** — transformar "Exemplos" em grade com valor e botão
   "Comprar" que leva ao item correspondente na Shopee/Mercado Livre.
2. **Integração de pagamento** — Mercado Pago, PagBank ou Stripe (checkout
   hospedado, menos burocracia que gateway próprio).
3. **Cálculo de frete** — API dos Correios ou Melhor Envio no checkout.
4. **Instagram** — embed do feed com as peças mais recentes.
5. **LGPD** — página de política de privacidade se começar a coletar dados
   de clientes.
