# Política de Privacidade

**Última Atualização:** 15 de dezembro de 2026

## Introdução

Bem-vindo à UpSpeech ("nós" ou "nosso/a"). A UpSpeech é operada pela UPSPEECH, SOCIEDADE UNIPESSOAL, LDA., com sede em Portugal. Estamos empenhados em proteger a sua privacidade e em tratar as suas informações pessoais com cuidado e transparência. Esta Política de Privacidade explica como recolhemos, utilizamos, divulgamos e protegemos as suas informações quando utiliza a nossa plataforma de terapia da fala.

A UpSpeech é uma plataforma multi-tenant de software-como-serviço (SaaS) concebida para terapeutas da fala e os seus pacientes em todo o espetro da terapia da fala, sendo a gaguez a primeira condição abrangida. Apoia a prática estruturada entre sessões, o feedback do terapeuta e a automatização de relatórios clínicos assistida por IA. A UpSpeech está disponível como aplicação web e como aplicações móveis para iOS e Android.

Ao utilizar a UpSpeech, concorda com a recolha e utilização de informações de acordo com esta política. Se não concordar com as nossas políticas e práticas, por favor não utilize a nossa plataforma.

## Informações que Recolhemos

### 1. Informações da Conta

Quando cria uma conta, recolhemos:

- **Endereço de email** - Utilizado para autenticação e comunicações da conta
- **Palavra-passe** - Protegida com bcrypt (nunca armazenamos palavras-passe em texto simples)
- **Nome completo** (primeiro e último nome) - Utilizado para identificação e geração de relatórios
- **Função do utilizador** - Determina o seu nível de acesso (proprietário, administrador, terapeuta, cliente/paciente, membro)
- **Preferência de idioma** - Para apresentação localizada da interface (inglês, português, espanhol)
- **Afiliação organizacional** - A organização/tenant a que pertence

### 2. Gravações de Áudio e Vídeo

A UpSpeech permite aos utilizadores carregar gravações de fala para análise:

- **Ficheiros de áudio/vídeo** - Gravações de sessões de fala, que podem conter dados de voz e outras informações identificáveis
- **Metadados da gravação** - Nome original do ficheiro, tipo de ficheiro, tamanho, duração, data e hora do carregamento
- **Tipo de gravação** - Se a gravação é apenas áudio ou vídeo e áudio
- **Tipo de relatório** - Classificação como avaliação ou gravação de sessão
- **Confirmação de consentimento** - Confirmação de que obteve o consentimento necessário antes de carregar gravações
- **Hash do ficheiro** - Um hash criptográfico utilizado para detetar carregamentos duplicados dentro da sua organização

**Importante:** As gravações de áudio e vídeo podem conter informações de saúde sensíveis. Armazenamos estes ficheiros num serviço de armazenamento na nuvem na União Europeia, com encriptação em repouso e em trânsito.

### 3. Transcrições e Conteúdo Gerado por IA

Utilizamos serviços de inteligência artificial de terceiros para processar as suas gravações de áudio:

- **Transcrições** - Transcrições de texto geradas a partir das suas gravações de áudio utilizando reconhecimento de fala por IA
- **Relatórios gerados por IA** - Rascunhos de relatórios clínicos gerados utilizando modelos de linguagem de grande escala
- **Anotações de disfluências** - Deteção e classificação automatizadas de disfluências de fala (repetições, prolongamentos, bloqueios)
- **Dados de análise de fala** - Análise estatística de padrões de fala e gravidade da gaguez
- **Conversas de prática em tempo real** - Em cenários de prática interativos ("modo realista"), o áudio do seu microfone é transmitido em tempo real a serviços de voz por IA para que possa manter uma conversa falada com um parceiro de prática de IA. O áudio em direto é processado de forma transitória para gerar as respostas faladas da IA; uma transcrição e um resumo da conversa podem ser mantidos como parte do seu histórico de prática

### 4. Relatórios Clínicos e Notas

Os terapeutas criam e gerem documentação clínica:

- **Conteúdo dos relatórios** - Observações clínicas, avaliações, recomendações de tratamento (formatados em HTML, higienizados por segurança)
- **Metadados dos relatórios** - Título, estado (rascunho/pronto), tipo de relatório (avaliação, sessão, relatório para seguro), data de criação
- **Notas dos relatórios** - Notas e observações clínicas adicionais
- **Seleções de exercícios** - Exercícios de consulta associados aos relatórios

### 5. Relações Terapeuta-Paciente

Registamos relações profissionais dentro da plataforma:

- **Atribuições de terapeutas** - Ligações formais entre terapeutas e os seus pacientes
- **Estado da atribuição** - Se a relação está ativa ou inativa
- **Códigos de convite** - Códigos utilizados pelos terapeutas para convidar pacientes para a plataforma
- **Atribuições de exercícios** - Mini jogos e exercícios de consulta atribuídos pelos terapeutas aos pacientes
- **Estado de conclusão** - Estado de conclusão, classificações de dificuldade, gravações dos pacientes

### 6. Dados de Progresso e Análise

Registamos o progresso dos utilizadores e a utilização da plataforma:

- **Dados de conclusão de exercícios** - Quais exercícios foram concluídos, quando, e gravações associadas
- **Estatísticas de disfluências** - Medições quantitativas de comportamentos de gaguez ao longo do tempo
- **Anotações de técnicas** - Utilização de técnicas terapêuticas (gaguez voluntária, pull-outs, cancelamentos, etc.)
- **Métricas de progresso** - Resumos estatísticos da evolução do paciente
- **Utilização da plataforma** - Horários de início de sessão, utilização de funcionalidades, duração das sessões

### 7. Feedback e Comunicações

Os utilizadores podem fornecer feedback dentro da plataforma:

- **Feedback sobre relatórios** - Comentários e avaliações sobre relatórios gerados
- **Feedback geral** - Relatórios de erros, pedidos de funcionalidades, feedback sobre a experiência de utilização
- **Comunicações de suporte** - Correspondência por email com a nossa equipa de suporte
- **Notificações do sistema** - Atividade relacionada com a sua conta e pacientes atribuídos

### 8. Dados Técnicos e de Utilização

Recolhemos automaticamente determinadas informações técnicas:

- **Tokens de autenticação** - Tokens JWT armazenados no localStorage do seu navegador (web) ou no armazenamento seguro do dispositivo (Keychain no iOS, Keystore no Android) nas nossas aplicações móveis, para o manter com sessão iniciada
- **Informações do navegador** - Tipo de navegador, versão e tipo de dispositivo (para compatibilidade e resolução de problemas)
- **Informações do dispositivo móvel** - Quando utiliza as nossas aplicações iOS ou Android, recolhemos a versão da aplicação, o modelo do dispositivo e a versão do sistema operativo, para compatibilidade e resolução de problemas
- **Tokens de notificações push** - Se ativar as notificações na aplicação móvel, armazenamos um token push do dispositivo para lhe podermos entregar lembretes e atualizações
- **Endereço IP** - Para monitorização de segurança e análise geográfica
- **Registos de acesso** - Timestamps e ações realizadas dentro da plataforma (para auditoria de segurança)

### 9. Dados da Organização/Tenant

Para contas organizacionais (clínicas de terapia da fala, instalações de saúde):

- **Nome e identificador da organização**
- **Marca personalizada** - Logótipo, esquema de cores, URL do website, informações de contacto
- **Preferências de idioma e fuso horário**
- **Configurações de feature flags** - Quais funcionalidades da plataforma estão ativadas para a sua organização

## Como Utilizamos as Suas Informações

Utilizamos as informações que recolhemos para os seguintes fins:

### 1. Fornecer e Melhorar os Serviços

- **Gestão de contas** - Criar e gerir contas de utilizadores, autenticar utilizadores
- **Análise de fala** - Processar gravações de áudio para gerar transcrições e relatórios clínicos
- **Fluxos de trabalho clínicos** - Permitir que os terapeutas criem relatórios, atribuam exercícios e acompanhem o progresso dos pacientes
- **Envolvimento do paciente** - Permitir que os pacientes concluam exercícios, carreguem gravações e vejam o seu progresso
- **Funcionalidade da plataforma** - Fornecer funcionalidades essenciais incluindo isolamento multi-tenant, controlo de acesso baseado em funções e atualizações em tempo real

### 2. Processamento por IA e Geração de Relatórios

- **Transcrição** - Enviar as suas gravações de áudio para um prestador de reconhecimento de fala para conversão de fala em texto
- **Conversas de prática em tempo real** - Transmitir o seu áudio em direto a serviços de voz e de linguagem por IA para viabilizar cenários de prática falada interativos
- **Automatização de relatórios** - Gerar rascunhos de relatórios clínicos utilizando modelos de linguagem de grande escala, com base na transcrição e no seu contexto clínico
- **Deteção de disfluências** - Identificar e classificar automaticamente comportamentos de gaguez nas gravações
- **Informações clínicas** - Fornecer análises estatísticas e tendências para apoiar o planeamento do tratamento
- **Treino opcional de modelos (mediante consentimento)** - Com o seu consentimento explícito (opt-in), as suas gravações de voz podem ser mantidas após eliminar a sua conta e utilizadas para treinar futuras versões dos modelos de IA de terapia da fala da UpSpeech. O seu nome e os dados da sua conta são removidos, mas uma voz pode ainda identificar quem fala, por isso estas gravações continuam a ser dados pessoais e só as utilizamos com o seu consentimento. É opcional, requer adesão explícita, e pode mudar de ideias no momento da eliminação, selecionando "Eliminar tudo". As gravações de voz são dados biométricos ao abrigo do artigo 9.º do RGPD; este tratamento só ocorre mediante o seu consentimento específico e explícito

### 3. Comunicação

- **Notificações do serviço** - Enviar atualizações importantes sobre a sua conta, atribuições ou alterações na plataforma
- **Convites de terapeutas** - Enviar códigos de convite por email a potenciais pacientes em nome dos terapeutas
- **Notificações push** - Se utilizar a nossa aplicação móvel e der o seu consentimento, enviar lembretes e atualizações sobre a sua prática, atribuições e conta para o seu dispositivo
- **Respostas de suporte** - Responder às suas questões, feedback e pedidos de suporte
- **Comunicações administrativas** - Enviar informações relacionadas com a conta, alertas de segurança ou atualizações de políticas
- **Pedidos no formulário de adesão** - Quando carrega no botão do primeiro passo do formulário de adesão no nosso website, guardamos o email que introduziu e podemos entrar em contacto consigo sobre o seu pedido

### 4. Segurança e Conformidade

- **Autenticação e autorização** - Verificar a identidade do utilizador e aplicar permissões baseadas em funções
- **Prevenção de fraude** - Detetar e prevenir acessos não autorizados, abusos ou ameaças de segurança
- **Isolamento multi-tenant** - Garantir a separação rigorosa de dados entre organizações
- **Registo de auditoria** - Manter registos de acessos e modificações para conformidade de segurança
- **Integridade dos dados** - Prevenir carregamentos duplicados e garantir a consistência dos dados

### 5. Análise e Melhoria

- **Contagens de utilização** - Contamos quantas pessoas usam cada funcionalidade, com que frequência e se voltam a usá-la, a partir dos registos que a plataforma já guarda para prestar o serviço. Uma vez por dia, os nossos servidores enviam os totais desse dia, de todas as pessoas, à PostHog, o nosso fornecedor de análise, que os guarda na UE: quantas práticas foram feitas, quantos pacientes praticaram, quantas gravações foram carregadas e quantas não puderam ser processadas, quantos lembretes foram enviados e abertos, e quantas notificações não chegaram, cada um também separado por plataforma quando a conhecemos. Estes totais são só contagens, sem nome, conta ou clínica. A base é o nosso interesse legítimo em manter e melhorar o serviço.
- **Análise de produto, só se concordar** - Os dados de utilização são opcionais. Perguntamos-lhe no aviso de cookies na web e na aplicação móvel, e o Sim nunca vem pré-selecionado. A sua resposta fica guardada na sua conta, por isso vale em todos os dispositivos em que inicia sessão. Se disser que sim, a aplicação e a web enviam eventos à PostHog, que os guarda na UE: quando uma prática começa e termina, quando uma prática para antes do fim e porquê (saiu da prática, ou falhou a gravação ou o carregamento), quando abre um lembrete e quando diz ao seu terapeuta como correu uma prática. A web envia também as páginas que abre e de que sai, e os principais passos na utilização da plataforma: registo e início de sessão, convites enviados e aceites, perguntas de anamnese respondidas, planos atribuídos, feedback enviado, relatórios gerados e gravações feitas, com a sua duração. A aplicação móvel envia também quais os ecrãs que abre. Os nossos servidores enviam mais três eventos: quando uma prática é guardada, quando uma gravação não pode ser processada e quando lhe é enviado um lembrete. Cada evento está ligado ao ID da sua conta, ao seu papel e à sua clínica. Os eventos da aplicação ou da web levam também o tipo de dispositivo e um ID aleatório do dispositivo, e os da aplicação móvel levam a versão da aplicação, a marca, o modelo e a versão do sistema operativo do telemóvel, e o grupo de teste ou de estudo em que está, se estiver em algum. Nunca enviamos gravações, a forma como avaliou a sua fala, notas, respostas que escreve, nem o seu nome ou o do seu terapeuta. Dizer que não não muda nada na aplicação, e pode mudar a sua resposta a qualquer momento nas Definições da aplicação móvel, em Dados de utilização, ou por email para **support@upspeech.app**.
- **Desenvolvimento de funcionalidades** - Identificar quais funcionalidades são mais valiosas e onde concentrar os esforços de desenvolvimento
- **Otimização de desempenho** - Monitorizar o desempenho do sistema e identificar estrangulamentos
- **Garantia de qualidade** - Testar e melhorar a precisão da transcrição por IA e da geração de relatórios

## Como Utilizamos a IA

A IA faz cinco tarefas na UpSpeech:

- **Transcrição** - Um prestador de reconhecimento de fala converte em texto as gravações que carrega e o áudio dos cenários de prática.
- **Rascunhos de relatórios** - Um modelo de linguagem escreve um primeiro rascunho do relatório clínico a partir da transcrição e do contexto que o seu terapeuta acrescenta.
- **Conversas de prática** - Nos cenários em modo realista, um prestador de voz converte a sua fala em texto e a resposta do parceiro de IA em fala, e um modelo de linguagem escreve a resposta.
- **Assistentes de chat** - Um modelo de linguagem responde a perguntas nos chats da aplicação para pacientes e terapeutas, e no assistente de ajuda.
- **Entrevista inicial** - Um modelo de linguagem faz as perguntas da entrevista inicial e resume as respostas para o seu terapeuta.

**As decisões clínicas são do seu terapeuta.** Um relatório escrito por IA é um primeiro rascunho para o seu terapeuta, que o pode editar. As contagens de disfluências e outras análises automáticas apoiam o critério do seu terapeuta e não o substituem. Nenhuma decisão sobre a sua terapia é tomada apenas pela IA.

**O que enviamos.** Conforme a tarefa: a sua gravação ou o áudio em direto, a respetiva transcrição, o contexto que o seu terapeuta escreve para um relatório e as suas mensagens de chat. Nos cenários de prática e na entrevista inicial enviamos também o seu nome, para que a IA se possa dirigir a si.

**Quem recebe.** Os prestadores de IA indicados na nossa [página de Subcontratantes](/pt/subprocessors/). Um serviço de rastreio de IA guarda um registo de cada pedido e resposta para podermos verificar a qualidade do que a IA produz. Eliminamos esse registo ao fim de 14 dias, e quando elimina a sua conta. Se escolher nas definições da conta deixar-nos guardar as suas conversas com a IA para melhorar os assistentes, guardamos as suas para além dos 14 dias até retirar essa escolha ou eliminar a conta. Se passarmos algum destes tratamentos para outra empresa, atualizaremos essa página e avisá-lo-emos antes de a mudança produzir efeitos.

## Como Partilhamos as Suas Informações

Não vendemos as suas informações pessoais a terceiros. Partilhamos as suas informações apenas nas seguintes circunstâncias limitadas:

### 1. Prestadores de Serviços Terceiros

Recorremos a outras empresas para operar partes da UpSpeech. Cada uma trata os dados apenas segundo as nossas instruções e ao abrigo de um contrato connosco. Dividem-se nestes grupos:

- **Alojamento e armazenamento** - Os nossos servidores, base de dados e armazenamento de ficheiros, todos na União Europeia
- **Prestadores de IA** - Reconhecimento de fala, geração de voz e modelos de linguagem, que recebem gravações, transcrições e mensagens de chat conforme descrito em "Como Utilizamos a IA"
- **Rastreio de IA** - Um registo de cada pedido e resposta de IA, utilizado para verificar a qualidade e corrigir erros
- **Retransmissão de média em tempo real** - Transporta o áudio em direto das conversas de prática quando não é possível uma ligação direta
- **Email e notificações push** - Entrega emails transacionais e notificações no seu dispositivo móvel
- **Análise de produto e rastreio de erros** - Como a plataforma é utilizada, e relatórios de erros
- **Alojamento do website** - O nosso website público e o seu formulário de acesso antecipado

A lista completa, com o que cada prestador recebe, onde trata os dados e a salvaguarda de qualquer transferência para fora da UE, está na nossa [página de Subcontratantes](/pt/subprocessors/). Atualizamos essa página antes de acrescentarmos ou substituirmos um prestador.

### 2. Dentro da Sua Organização

No nosso sistema multi-tenant:

- **Terapeutas** na sua organização podem ver todos os relatórios e dados de pacientes dentro da organização (sujeitos às permissões da sua função)
- **Administradores** na sua organização podem gerir utilizadores, ver análises e aceder a dados de toda a organização
- **Pacientes** só podem ver os seus próprios dados de prática e progresso. Os relatórios de sessão são visíveis para os terapeutas, não para os pacientes
- **Proprietários da plataforma** (administradores da UpSpeech) têm acesso entre tenants apenas para fins de administração do sistema e suporte

### 3. Requisitos Legais

Podemos divulgar as suas informações se tal for exigido por lei ou em resposta a:

- **Ordens judiciais ou processos legais** - Intimações, mandados ou outros pedidos legais
- **Pedidos de autoridades policiais** - Pedidos válidos de autoridades governamentais
- **Proteção legal** - Para proteger os nossos direitos, propriedade ou segurança, ou os dos nossos utilizadores ou do público
- **Conformidade regulamentar** - Para cumprir requisitos regulamentares aplicáveis de saúde, proteção de dados ou outros

### 4. Transferências Empresariais

Se a UpSpeech estiver envolvida numa fusão, aquisição ou venda de ativos, as suas informações podem ser transferidas para a entidade adquirente. Notificá-lo-emos por email e/ou aviso destacado na nossa plataforma de qualquer alteração na propriedade ou controlo.

### 5. Com o Seu Consentimento

Podemos partilhar as suas informações para outros fins com o seu consentimento explícito, tal como:

- Partilhar dados de investigação anonimizados com instituições académicas
- Participar em estudos de caso ou testemunhos (com a sua aprovação prévia)
- Integrar com ferramentas de terceiros que autorize

## Armazenamento de Dados e Segurança

### Onde Armazenamos os Seus Dados

- **Base de dados** - Base de dados PostgreSQL no nosso prestador de alojamento, em servidores da União Europeia
- **Armazenamento de ficheiros** - Armazenamento na nuvem na União Europeia
- **Servidores de aplicações** - O nosso prestador de alojamento, em servidores da União Europeia

### Medidas de Segurança

Implementamos práticas de segurança padrão da indústria:

- **Encriptação em trânsito** - Todos os dados transmitidos entre o seu navegador e os nossos servidores utilizam encriptação TLS/SSL (HTTPS)
- **Encriptação em repouso** - Os ficheiros de áudio e as bases de dados são encriptados quando armazenados
- **Segurança de palavras-passe** - As palavras-passe são protegidas com bcrypt, um algoritmo criptográfico seguro
- **Autenticação JWT** - Autenticação baseada em tokens: o token de acesso dura 15 minutos e é renovado com um token de atualização de utilização única que dura 7 dias
- **Controlo de acesso baseado em funções** - Aplicação rigorosa de permissões de utilizador com base nas funções
- **Isolamento multi-tenant** - Isolamento ao nível das linhas da base de dados garante que as organizações não acedem aos dados umas das outras
- **Higienização de entradas** - Todas as entradas dos utilizadores são higienizadas para prevenir XSS, injeção de SQL e outros ataques
- **Limitação de taxa** - Proteção contra ataques de força bruta nos endpoints de autenticação
- **Monitorização de segurança** - Monitorização contínua de atividades suspeitas e acessos não autorizados
- **Atualizações regulares** - Aplicação atempada de correções e atualizações de segurança

### Retenção de Dados

- **Contas ativas** - Retemos os seus dados enquanto a sua conta estiver ativa, com exceção das gravações indicadas abaixo
- **Gravações de sessão e de avaliação** - Uma gravação que o terapeuta carrega para gerar um relatório é eliminada cerca de um dia depois de o relatório ser gerado, ou antes, se o terapeuta confirmar o relatório. Se não for possível gerar o relatório, ou se este ainda for um rascunho, a gravação é eliminada 30 dias após o carregamento. A transcrição e o relatório são conservados como parte do registo clínico
- **Conversas de prática gravadas** - O áudio e o vídeo guardados de uma conversa de prática são conservados enquanto a conta estiver ativa, para que o paciente e o seu terapeuta os possam voltar a ouvir
- **Gravações de prática** - As gravações que o paciente faz durante os exercícios são conservadas enquanto a conta estiver ativa, para que o paciente e o seu terapeuta possam acompanhar a evolução ao longo do tempo
- **Contas inativas** - Se a sua conta estiver inativa durante 2 anos, podemos eliminar os seus dados após aviso prévio
- **Retenção legal** - Podemos reter determinados dados por mais tempo se exigido por lei ou para fins comerciais legítimos (ex.: prevenção de fraude, litígios)
- **Pedidos de eliminação** - Pode solicitar a eliminação dos seus dados a qualquer momento (consulte a secção Os Seus Direitos)
- **Cópias de segurança** - Os dados eliminados podem persistir em cópias de segurança até 90 dias antes da remoção permanente

## Os Seus Direitos

Ao abrigo do Regulamento Geral sobre a Proteção de Dados (RGPD), tem os seguintes direitos relativamente às suas informações pessoais:

### 1. Acesso e Portabilidade

- **Acesso** - Solicitar uma cópia das informações pessoais que detemos sobre si
- **Portabilidade de dados** - Receber os seus dados num formato estruturado e legível por máquina (JSON)
- **Painel da conta** - Ver as suas gravações e o seu histórico de exercícios diretamente na plataforma. Os terapeutas podem também ver e transferir os relatórios de sessão dos seus pacientes

### 2. Correção e Atualização

- **Atualizações de perfil** - Atualizar o seu nome, email, palavra-passe e preferência de idioma nas Definições da Conta
- **Correção de dados** - Solicitar a correção de informações inexatas ou incompletas
- **Edição de relatórios** - Os terapeutas podem editar relatórios em rascunho antes de os finalizar

### 3. Eliminação e Restrição

- **Eliminação da conta** - Elimine a sua conta e os dados associados diretamente na aplicação (Definições → Conta → Eliminar conta), ou contactando-nos. A eliminação é permanente e não pode ser desfeita a partir da aplicação
- **Retenção opcional de gravações** - Se concedeu consentimento para treino de IA, pode escolher no momento da eliminação manter as suas gravações para treino de modelos. O ID de utilizador, o nome, os nomes de ficheiros, as transcrições e as notas do terapeuta são removidos, e o áudio é mantido. Como uma voz pode ainda identificar quem fala, estas gravações continuam a ser dados pessoais, mantidos ao abrigo do seu consentimento para treino. Se não concedeu este consentimento, as gravações são eliminadas juntamente com a conta
- **Eliminação de gravações** - Eliminar gravações individuais de áudio/vídeo, o que também elimina o ficheiro armazenado
- **Eliminação de relatórios** - Eliminar relatórios específicos (apenas terapeutas)
- **Restrição de processamento** - Solicitar que paremos de processar os seus dados (com algumas exceções para requisitos legais)
- **Retirar consentimento para treino** - Pode retirar o consentimento a qualquer momento em Definições → Dados de treino, ou enviando email para **support@upspeech.app**. Retirar o consentimento não desfaz o treino já feito com as suas gravações, que são identificadas por um código em vez do seu nome. A partir desse momento, nenhuma das suas gravações é utilizada. Para preocupações mais amplas, contacte-nos em **support@upspeech.app**

### 4. Oposição e Retirada

- **Opor-se ao processamento** - Opor-se a determinadas utilizações dos seus dados (ex.: comunicações de marketing, embora atualmente não enviemos emails de marketing)
- **Retirar o consentimento** - Retirar o consentimento para processamento quando o consentimento é a base legal
- **Opt-out** - Cancelar a subscrição de emails não essenciais utilizando a ligação de cancelamento de subscrição

### 5. Reclamação

- **Autoridade de controlo** - Apresentar uma reclamação junto da Comissão Nacional de Proteção de Dados (CNPD) ou da autoridade de proteção de dados do seu país
- **Contacte-nos** - Contacte-nos diretamente com questões de privacidade em support@upspeech.app

**Para exercer estes direitos**, envie-nos um email para **support@upspeech.app** com o seu pedido. Responderemos no prazo de 30 dias.

## Crianças e Jovens

Normalmente, as crianças não têm conta própria na UpSpeech. O terapeuta da criança cria um registo de paciente para ela, e um dos pais ou o tutor liga a sua própria conta a esse registo. Quem se liga aceita a responsabilidade por cada criança a que se liga e faz a prática em conjunto com ela. A criança pode tocar no ecrã durante um exercício, com o adulto ao lado, mas nunca inicia sessão.

O terapeuta pode dar a um adolescente uma conta própria, quando considera que o adolescente consegue gerir a sua prática sozinho. Um adolescente com conta utiliza a UpSpeech como qualquer outro paciente, e o resto desta política aplica-se a ele.

Se um dos pais gravar a prática da criança, a gravação é apenas de áudio. Não é transcrita, não é analisada por IA e nunca é utilizada para treinar modelos. Uma gravação de sessão que o terapeuta do seu filho carregue é diferente: é transcrita para o terapeuta receber um rascunho de relatório, e continua a nunca ser utilizada para treinar modelos.

A secção seguinte é escrita para os pais ou o tutor.

## Se Acompanha a Prática de uma Criança

### Quem É Responsável pelos Dados do Seu Filho

A clínica do seu filho é a responsável pelo tratamento dos dados dele, ou o terapeuta, se trabalhar por conta própria. A UpSpeech trata esses dados por conta da clínica, como subcontratante, para fazer funcionar a aplicação. A UpSpeech é a responsável pelo tratamento da sua própria conta.

### O Que Guardamos sobre o Seu Filho

- O registo de paciente que o terapeuta do seu filho cria
- A sua ligação ao seu filho, com a data em que aceitou a responsabilidade e a versão da declaração de responsabilidade que aceitou
- Se consentiu as gravações, para cada criança
- A prática que fazem juntos: que exercícios, quando e como correram
- As gravações que faz, se as houver

### Quem Pode Ver

O terapeuta do seu filho e a respetiva clínica. Os prestadores indicados na nossa [página de Subcontratantes](/pt/subprocessors/) tratam os dados apenas para fazer funcionar a aplicação.

### Gravações

É o adulto que carrega em gravar, e só é captado áudio. Dá o seu consentimento para cada criança antes da primeira gravação. A gravação fica guardada para a clínica do seu filho, onde o terapeuta a pode ouvir.

### O Que Nunca Fazemos

- Não transcrevemos uma gravação que faça do seu filho nem a analisamos com IA. Não chega a nenhum prestador de conversão de voz em texto nem de IA.
- Nunca utilizamos os dados do seu filho para treinar modelos.
- O assistente de conversa para pais recebe a idade do seu filho, nunca o nome.

### Durante Quanto Tempo os Guardamos

Como descrito em Retenção de Dados, acima.

### Exercer os Direitos do Seu Filho

Pode exercer em nome do seu filho os direitos descritos em Os Seus Direitos. Peça à clínica do seu filho, ou envie email para **support@upspeech.app**.

### Quando o Seu Filho Crescer

O registo do seu filho não se transforma numa conta própria, e nada muda num aniversário. Quando o seu filho estiver pronto para gerir a sua própria prática, o terapeuta pode criar-lhe uma conta, e o resto desta política aplica-se então a essa conta. O registo da prática que fizeram em conjunto fica com a clínica, como descrito em Retenção de Dados.

## Transferências Internacionais de Dados

A UpSpeech está sediada em Portugal, na União Europeia, e os nossos servidores, base de dados e armazenamento de ficheiros estão na UE. Alguns prestadores tratam dados fora da UE, incluindo nos Estados Unidos. A nossa [página de Subcontratantes](/pt/subprocessors/) indica onde cada um trata os dados.

Quando os dados são transferidos para fora do Espaço Económico Europeu (EEE), a transferência assenta numa decisão de adequação da Comissão Europeia, como o Quadro de Privacidade de Dados UE-EUA quando o prestador está certificado ao abrigo dele, ou nas Cláusulas Contratuais-Tipo da Comissão.

Se estiver a aceder à nossa plataforma fora da UE, tenha em atenção que as suas informações são armazenadas na União Europeia, que possui normas rigorosas de proteção de dados ao abrigo do Regulamento Geral sobre a Proteção de Dados (RGPD).

## Base Legal para o Processamento (RGPD)

A UpSpeech está sediada em Portugal e sujeita ao Regulamento Geral sobre a Proteção de Dados (RGPD). Processamos os seus dados pessoais com base nos seguintes fundamentos legais:

- **Contrato** - Processamento necessário para fornecer os nossos serviços ao abrigo dos nossos Termos de Serviço
- **Interesses legítimos** - Para prevenção de fraude, segurança, análise e melhoria do serviço, incluindo os totais diários que os nossos servidores enviam à PostHog, sem nome, conta ou clínica
- **Consentimento** - Para atividades de processamento específicas em que solicitamos o seu consentimento (ex.: carregamento de gravações, análise de produto, incluindo os eventos que os nossos servidores enviam à PostHog sobre quem disse que sim)
- **Obrigação legal** - Para cumprir leis e regulamentos aplicáveis

Os seus direitos ao abrigo do RGPD estão descritos na secção "Os Seus Direitos" acima.

### Contacto para Proteção de Dados

Para questões relacionadas com o RGPD, contacte-nos em **support@upspeech.app**.

A nossa autoridade de controlo é a Comissão Nacional de Proteção de Dados (CNPD), Portugal.

## Cookies e Tecnologias de Rastreio

A UpSpeech utiliza tecnologias de rastreio mínimas:

### Armazenamento Local

Armazenamos o seguinte no localStorage do seu navegador:

- **Token de autenticação** - Token JWT para manter a sua sessão (expira após 15 minutos e é renovado enquanto utiliza a aplicação; a sessão termina após 7 dias sem utilização)
- **Dados do perfil do utilizador** - Cópia em cache das suas informações de utilizador para carregamentos de página mais rápidos
- **Preferência de idioma** - O idioma de interface selecionado

Nas nossas aplicações móveis, a informação equivalente (token de autenticação, perfil em cache e preferência de idioma) é armazenada no armazenamento seguro do dispositivo (Keychain no iOS, Keystore no Android) em vez do localStorage do navegador.

### Cookies de Análise

Utilizamos cookies de análise (Google Analytics, Microsoft Clarity, PostHog) para compreender como os utilizadores interagem com a nossa plataforma. Estes cookies só são definidos com o seu consentimento explícito. Não utilizamos cookies para fins de publicidade ou rastreio, e não participamos em redes de publicidade comportamental. Para mais detalhes, consulte a nossa [Política de Cookies](/pt/cookies/). Nas aplicações móveis, o SDK da PostHog só começa depois de concordar, e guarda o seu ID aleatório do dispositivo no armazenamento da própria aplicação.

### Definições do Navegador

Pode limpar o localStorage a qualquer momento através das definições do seu navegador. Tenha em atenção que limpar o localStorage terminará a sua sessão na plataforma.

Para mais detalhes, consulte a nossa [Política de Cookies](/pt/cookies/).

## Alterações a Esta Política de Privacidade

Podemos atualizar esta Política de Privacidade periodicamente para refletir alterações nas nossas práticas, tecnologia, requisitos legais ou outros fatores. Notificá-lo-emos de quaisquer alterações materiais através de:

- **Notificação por email** - Enviando um email para o endereço associado à sua conta
- **Aviso na plataforma** - Exibindo um aviso destacado dentro da plataforma
- **Data da Última Atualização** - Atualizando a data de "Última Atualização" no topo desta política

A sua utilização continuada da UpSpeech após a data de entrada em vigor das alterações constitui a sua aceitação da Política de Privacidade atualizada. Se não concordar com as alterações, por favor descontinue a utilização da plataforma.

## Contacte-nos

Se tiver questões, preocupações ou pedidos relativos a esta Política de Privacidade ou às nossas práticas de dados, por favor contacte-nos:

**Email:** support@upspeech.app
**LinkedIn:** [https://www.linkedin.com/company/upspeech/](https://www.linkedin.com/company/upspeech/)
**Plataforma:** Utilize a ligação "Suporte" no rodapé da plataforma para submeter um pedido de suporte

Responderemos à sua consulta no prazo de 30 dias.

---

**Obrigado por confiar na UpSpeech com os seus dados. Estamos empenhados em proteger a sua privacidade e em fornecer uma plataforma segura e eficaz para a terapia da fala.**
