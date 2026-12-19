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

## Planos, calendário e cálculo personalizado
- [x] Guardar planos, associação de atletas e cálculo discriminado com proteção de acesso.
- [ ] Integrar o configurador de valores, ajustamentos, extras e geração de pagamentos na Base de Dados.
- [ ] Importar marcações sem confirmar presenças automaticamente.
- [ ] Avisar o treinador no fim de cada marcação e registar realização ou falta, avaliações e observações.
- [ ] Criar pagamento pendente automático por treino ou hora após confirmação, sem duplicar marcações.
- [ ] Mostrar os treinos confirmados e respetivos valores na ficha do atleta.
- [ ] Testar cálculos, gravação, acesso e apresentação.
