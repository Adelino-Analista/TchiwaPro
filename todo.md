# Tchiwa Pro — TODO

## Infraestrutura
- [x] Schema do banco de dados (alunos, professores, turmas, pagamentos, presenças, graduações)
- [x] Migrations aplicadas via webdev_execute_sql
- [x] Backend tRPC routers para todos os módulos
- [x] Upload da logo para CDN

## Frontend — Layout & Tema
- [x] Tema visual elegante (dark, paleta de cores premium laranja/azul)
- [x] Sidebar de navegação com logo e menu completo
- [x] DashboardLayout adaptado para Tchiwa Pro
- [x] Sistema de rotas completo (App.tsx)
- [x] Tipografia e tokens de design

## Módulo 1 — Dashboard
- [x] Cards de métricas: alunos ativos, faturamento, frequência, próximas aulas
- [x] Gráfico de faturamento mensal
- [x] Gráfico de frequência semanal
- [x] Lista de próximas aulas do dia
- [x] Alunos com mensalidades em atraso

## Módulo 2 — Gestão de Alunos
- [x] Listagem de alunos com filtros e busca
- [x] Cadastro completo de aluno (formulário)
- [x] Perfil individual do aluno
- [x] Histórico de graduações (faixas)
- [x] Status (ativo/inativo/suspenso)

## Módulo 3 — Controle Financeiro
- [x] Listagem de pagamentos com status
- [x] Registro de mensalidades
- [x] Status: pago / pendente / atrasado
- [x] Histórico financeiro por aluno
- [x] Relatório de faturamento

## Módulo 4 — Gestão de Professores
- [x] Listagem de professores
- [x] Cadastro de professor com especialidades
- [x] Horários disponíveis
- [x] Turmas atribuídas

## Módulo 5 — Agenda de Aulas
- [x] Visualização de horários semanais
- [x] Turmas com professor e capacidade
- [x] Criação/edição de aulas
- [x] Filtros por modalidade e professor

## Módulo 6 — Controle de Frequência
- [x] Registro de presença por aula
- [x] Histórico de frequência por aluno
- [x] Estatísticas de presença
- [x] Relatório de frequência

## Módulo 7 — Sistema de Graduações
- [x] Controle de evolução por faixa
- [x] Registro de mudança de faixa com data e avaliador
- [x] Histórico completo de graduações
- [x] Visualização por modalidade

## Módulo 8 — Área do Aluno
- [x] Portal do aluno (view restrita)
- [x] Visualização de mensalidades e status
- [x] Frequência pessoal
- [x] Próximas aulas
- [x] Progresso de graduação

## Módulo 9 — Relatórios
- [x] Faturamento por período
- [x] Taxa de frequência
- [x] Alunos inadimplentes
- [x] Evolução de graduações

## Módulo 10 — Autenticação & Acesso
- [x] Níveis de acesso: administrador, professor, aluno
- [x] Proteção de rotas por papel (role)
- [x] Login via Manus OAuth
- [x] Redirecionamento por papel após login

## Testes
- [x] Testes unitários dos routers principais (15 testes passados)
- [x] Verificação de fluxos críticos

## Dados de Demonstração
- [x] 5 modalidades inseridas
- [x] 4 professores inseridos
- [x] 5 turmas com horários semanais
- [x] 10 alunos inseridos
- [x] Pagamentos de Fevereiro e Março 2026
- [x] Presenças registadas
- [x] Graduações históricas
