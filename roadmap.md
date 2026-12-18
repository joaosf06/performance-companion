# Correção de segurança de papéis

- [x] Restringir INSERT de user_roles a treinadores, mantendo SELECT, DELETE e o trigger de registo.
- [x] Verificar chamadas no código e ausência de política UPDATE.
- [x] Testar recusa de autopromoção, perfil e player no registo, e atribuição por treinador (quatro testes passaram).
- [x] Apresentar políticas finais e sugerir proteção do último treinador sem a implementar.
## Treino Grátis
- [x] Fase 1, 3, 4 (pedidos, spam, encarregado/consentimento)
- [ ] Fase 2 emails — aguarda email de destino, domínio verificado / escolha do serviço
- [ ] Página /privacidade — aguarda texto da política

## Gestão de atletas — Base de Dados
- [x] Organizar a área em Atletas, Presenças, Sessões, Pagamentos, Equipamentos e Avaliações, conforme o modelo enviado.
- [x] Guardar fichas e histórico com acesso exclusivo de treinadores; políticas verificadas e gravação testada com atleta temporário.
- [x] Verificar cálculos, gravação após recarregar e apresentação em computador, iPad e telemóvel (1280, 768 e 430 px).

## Planos e cálculo personalizado
- [ ] Guardar planos, associação de atletas e cálculo discriminado com proteção de acesso.
- [ ] Configurador de valores, ajustamentos, extras e geração de pagamentos.
- [ ] Importar marcações sem confirmar presenças automaticamente.
- [ ] Testar cálculos, gravação, acesso e apresentação.
