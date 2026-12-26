# M.A.M — Industrial Luxury Website

Landing page em Next.js + React + Tailwind, com Framer Motion, GSAP/ScrollTrigger, Lenis e Lucide React.

## Executar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Antes de publicar — personalização obrigatória

Este projeto usa conteúdo demonstrativo para não inventar informações da empresa. Atualize:

1. **Métricas:** no `app/page.tsx`, substitua 12 anos, 350 projetos, 100% e 24/7 pelos indicadores reais e comprováveis. Remova o aviso de indicadores ilustrativos quando estiverem corretos.
2. **Cases:** substitua os três cases demonstrativos por projetos reais, locais, escopos, prazos e fotografias autorizadas.
3. **WhatsApp:** troque `5500000000000` pelo número comercial em formato internacional (55 + DDD + número).
4. **E-mail, endereço e canais:** revise os dados do rodapé.
5. **Normas e certificações:** confirme quais requisitos, treinamentos, procedimentos e certificações são efetivamente aplicáveis e mantidos pela M.A.M.
6. **Imagens:** as imagens vêm do Unsplash por URL. Para produção, prefira fotografias próprias e otimizadas em `public/`.

## Observações técnicas

- O cursor customizado é desativado em telas touch por CSS.
- O menu mobile é acessível por botão.
- `prefers-reduced-motion` reduz animações para usuários que preferem movimento reduzido.
- O smooth scroll usa Lenis; ScrollTrigger sincroniza com a rolagem.
- O formulário de orçamento foi representado por CTA direto para WhatsApp para evitar coletar dados sem um backend configurado.
- Para ativar formulário real, conecte uma API/CRM e implemente validação, consentimento e política de privacidade.
