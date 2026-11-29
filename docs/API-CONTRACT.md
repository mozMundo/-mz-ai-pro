
# MZ AI PRO — API Contract

Este documento descreve os endpoints que o backend deve disponibilizar para integrar com o frontend MZ AI PRO.

## 1. Autenticação

### POST /api/auth/register
Regista um novo utilizador.

### POST /api/auth/login
Autentica um utilizador.

### POST /api/auth/logout
Termina a sessão.

### GET /api/auth/me
Devolve os dados do utilizador autenticado.

## 2. Inteligência Artificial

### POST /api/chat
Envia uma mensagem para a IA.

Pedido:
- message: texto enviado pelo utilizador.

Resposta esperada:
- reply: resposta da IA.

## 3. Projetos

### GET /api/projects
Lista os projetos do utilizador.

### POST /api/projects
Cria um projeto.

### DELETE /api/projects/:id
Remove um projeto.

## 4. Ficheiros

### POST /api/files
Envia um ficheiro para o servidor.

### GET /api/files
Lista os ficheiros do utilizador.

## 5. Pagamentos

### POST /api/payments/mpesa
Inicia um pagamento M-Pesa.

### GET /api/payments/status/:id
Consulta o estado de um pagamento.

## 6. Segurança

- Validar todos os pedidos no backend.
- Nunca guardar chaves secretas no frontend.
- Verificar a identidade do utilizador.
- Validar pagamentos no servidor.
- Aplicar limites de utilização da API.

**Importante:** este documento define os endpoints necessários. Não significa que o backend já esteja implementado.
