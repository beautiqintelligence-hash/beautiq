# BEAUTIQ INTELIGENCE

**Beleza com Inteligência.** A primeira etapa da experiência SaaS para gestão de negócios de beleza, estética e cuidados pessoais.

## Stack
- React + TypeScript
- Vite
- Recharts
- Lucide React
- CSS com tokens de tema e layout responsivo

## Executar localmente
```bash
npm install
npm run dev
```

Para validar a compilação:
```bash
npm run build
```

## O que está incluído nesta etapa
- Dashboard responsivo com indicadores e gráficos de demonstração.
- Navegação para os módulos de agenda, clientes, serviços, vendas, financeiro, despesas, equipe, relatórios, tarefas, marketing e assinatura.
- Área visual da assistente BEAUTIQ, sem conexão com modelo de IA ou backend.
- Quatro identidades visuais selecionáveis: Elegante, Delicado, Moderno e Sofisticado.
- Preferência de tema persistida localmente no navegador.
- Tela de boas-vindas acessível pela navegação e onboarding em quatro etapas: negócio, funcionamento/serviços/logotipo, identidade visual e revisão.
- Prévia local do nome do logotipo selecionado; nenhum arquivo é enviado ou armazenado nesta etapa.
- Datas de interface atualizadas dinamicamente conforme o calendário local.
- Configurações visuais para identidade do estabelecimento.

## Limites intencionais
Esta entrega é somente a camada de apresentação. Os nomes, números, agendamentos e registros são dados ilustrativos. Não há autenticação, persistência de negócio, isolamento multi-tenant no servidor, agenda operacional, pagamentos, integrações externas, envio real de mensagens, microfone funcional ou inteligência artificial conectada.

## Próximas etapas recomendadas
1. Definir autenticação, organizações/estabelecimentos e isolamento multi-tenant no backend.
2. Modelar banco de dados e permissões por proprietário, profissional e equipe.
3. Conectar os módulos de agenda, clientes, serviços e financeiro a dados reais.
4. Integrar a assistente BEAUTIQ com escopo e permissões próprios.
5. Implementar armazenamento seguro de logotipos e configurações por estabelecimento.

## Estrutura
- `src/App.tsx`: navegação, telas e componentes da experiência.
- `src/styles.css`: design system, temas e responsividade.
- `src/main.tsx`: ponto de entrada React.
