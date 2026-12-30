-- Traduções do site para o inglês. A chave é o próprio texto em português do painel:
-- se o texto mudar, a tradução antiga deixa de valer e o painel mostra que falta traduzir.
create table if not exists translations (
  pt text not null,
  en text not null,
  pt_md5 text generated always as (md5(pt)) stored primary key -- texto longo não cabe em índice
);

alter table translations enable row level security;

grant select on translations to anon, authenticated;
grant insert, update, delete on translations to authenticated;

drop policy if exists "public can read translations" on translations;
create policy "public can read translations"
  on translations for select using (true);

drop policy if exists "authenticated can all on translations" on translations;
create policy "authenticated can all on translations"
  on translations for all using (auth.role() = 'authenticated');

insert into translations (pt, en) values
  ('Desenvolvedor Full Stack',
   'Full Stack Developer'),
  ('Desenvolvedor full stack na SCI Sistemas Contábeis. Trabalho com sistemas web em Laravel e robôs em Python que emitem certidões em portais do governo. Também desenvolvo integrações para clientes, do banco de dados à entrega em produção.',
   'Full stack developer at SCI Sistemas Contábeis. I work on web systems in Laravel and on Python bots that issue certificates from government portals. I also build integrations for clients, from the database to production.'),
  ('Desenvolvedor full stack na SCI Sistemas Contábeis. Desenvolvo sistemas web com Laravel, do banco de dados à interface. Também crio sistemas próprios e integrações para clientes.',
   'Full stack developer at SCI Sistemas Contábeis. I build web systems with Laravel, from the database to the interface. I also create my own products and integrations for clients.'),
  ('Orçamentos com aceite por link',
   'Quotes clients can accept by link'),
  ('O Aceita.ai ajuda profissionais autônomos a enviar orçamentos e registrar a resposta do cliente. O cliente abre um link, sem criar conta, e pode aceitar, recusar ou pedir ajuste. No aceite, o sistema gera um comprovante em PDF. Versão de demonstração, em desenvolvimento.',
   'Aceita.ai helps self-employed professionals send quotes and record the client''s answer. The client opens a link, with no account needed, and can accept, decline or ask for changes. When a quote is accepted, the system generates a PDF receipt. Demo version, in development.'),
  ('Demonstração sem cadastro, com exemplos prontos
Página de resposta para o cliente, no computador e no celular
Comprovante com data, IP e código que revela alterações no orçamento
Nova versão do orçamento quando o cliente pede ajuste
Testes automáticos a cada envio de código',
   'Demo with sample data and no sign-up
Response page for the client, on desktop and mobile
Receipt with date, IP and a code that reveals changes to the quote
New version of the quote when the client asks for changes
Automated tests on every push'),
  ('Integração de estoque e preços entre ERP e e-commerce',
   'Stock and price integration between ERP and e-commerce'),
  ('A equipe da Inda Motos precisava repetir à mão, na loja virtual, cada mudança de preço ou estoque. Criei um programa que lê o banco Firebird do ERP, envia à Magazord só o que mudou e avisa por e-mail quando algo falha. Está em produção, com build automatizado no GitHub Actions.',
   'The Inda Motos team had to repeat every price or stock change by hand in their online store. I built a program that reads the ERP''s Firebird database, sends only what changed to Magazord and sends an email alert when something fails. It is in production, with automated builds on GitHub Actions.'),
  ('Leitura de estoque disponível (descontando reservas) e preço de venda direto do banco Firebird do ERP
Integração com a API v2 da Magazord, com retentativa automática quando a API limita as requisições (HTTP 429)
Sincronização incremental: só envia os produtos que mudaram desde a última execução
Proteção contra erros: variações acima de 20% no preço ou 50% no estoque geram alertas, que podem ser revertidos com um clique
Disparo automático de e-mail sempre que há erros ou alertas, com relatório em HTML na identidade visual da Inda Motos (logo embutida, tabelas de atualizados, erros e alertas com valor antigo → novo)
Assunto do e-mail que já resume o resultado (ex: "⚠ 3 erro(s), 120 atualizado(s)") e versão em texto puro para qualquer leitor de e-mail
Interface desktop com abas de atualizados, erros e alertas, barra de progresso e ação individual por produto
Modo agendado (--sync) para rodar sozinho pelo Agendador de Tarefas do Windows
Auto-update: o programa verifica a última versão no GitHub e se atualiza sozinho
Build automático do .exe via GitHub Actions a cada push, com a versão gravada no executável
Compatibilidade com o Windows 7 do cliente (Python 3.7 e certificados SSL embutidos)',
   'Reads available stock (minus reservations) and sale prices straight from the ERP''s Firebird database
Integration with Magazord''s API v2, with automatic retries when the API limits requests (HTTP 429)
Incremental sync: sends only the products that changed since the last run
Error protection: changes above 20% in price or 50% in stock raise alerts, which can be reverted with one click
Automatic email whenever there are errors or alerts, with an HTML report in the Inda Motos visual identity (embedded logo, tables of updates, errors and alerts with old → new values)
Email subject that sums up the result (e.g. "⚠ 3 errors, 120 updated") and a plain text version for any email client
Desktop interface with tabs for updates, errors and alerts, a progress bar and actions for each product
Scheduled mode (--sync) that runs on its own through Windows Task Scheduler
Auto-update: the program checks the latest version on GitHub and updates itself
Automatic .exe build with GitHub Actions on every push, with the version stored in the executable
Works on the client''s Windows 7 machine (Python 3.7 and bundled SSL certificates)'),
  ('Painel administrativo do portfólio',
   'Portfolio admin panel'),
  ('Sistema de gerenciamento de conteúdo desenvolvido para o portfólio pessoal. Permite atualizar todas as informações exibidas no portfólio público sem necessidade de alterar código.',
   'Content management system built for my personal portfolio. It updates everything shown on the public site without touching the code.'),
  ('Gerenciamento de projetos com upload de imagens
Cadastro de formações com upload de certificados
Controle de experiências profissionais
Gerenciamento de serviços e links de contato
Edição de perfil com upload de avatar
Autenticação segura via Google OAuth
Analytics integrado com Umami',
   'Project management with image upload
Education records with certificate upload
Work experience management
Services and contact links management
Profile editing with avatar upload
Secure sign-in with Google OAuth
Analytics integrated with Umami'),
  ('Após o período de estágio, fui promovido, consolidando minha atuação e responsabilidades no time. Assumi a linha de frente no diagnóstico e correção de scripts de automação, garantindo a resiliência de robôs que interagem diariamente com sistemas externos. Paralelamente, ganhei autonomia no desenvolvimento de software tradicional, entregando novas funcionalidades, corrigindo bugs e mantendo sistemas robustos baseados em Laravel.',
   'After my internship I was promoted and took on more responsibility in the team. I lead the diagnosis and repair of automation scripts, keeping reliable the bots that interact with external systems every day. I also gained autonomy in software development, delivering new features, fixing bugs and maintaining Laravel systems.'),
  ('Estagiário de Desenvolvimento',
   'Software Development Intern'),
  ('A SCI Sistemas Contábeis é uma empresa de tecnologia contábil com mais de 17 mil clientes em todo o Brasil, atendendo escritórios contábeis do Norte ao Sul do país.
Durante o estágio de 9 meses, atuei no desenvolvimento web e na manutenção dos robôs de automação — VMs desenvolvidas em Selenium para emissão de certidões negativas de débitos em portais governamentais. A fila de certidões a serem emitidas era historicamente alta devido ao volume de demanda, bloqueios nos portais e mudanças frequentes no código das páginas que exigiam diagnóstico e correção rápida dos scripts.

Fazendo parte do time responsável por essa frente, contribuí para reduzir significativamente o volume de pendências ao longo do estágio, garantindo maior disponibilidade e confiabilidade no processo de emissão para os clientes.
No desenvolvimento de sistemas, trabalhei com Laravel no frontend e backend, construindo APIs e estruturando lógica de negócio. O ecossistema incluía SQL (MySQL), MongoDB para gerenciamento das filas, Docker para padronização de ambientes e Git para versionamento e fluxo de entrega.',
   'SCI Sistemas Contábeis is an accounting technology company with more than 17,000 clients, serving accounting firms all over Brazil.
During my 9-month internship I worked on web development and on the maintenance of automation bots, built with Selenium, that issue tax clearance certificates from government portals. The queue of certificates was historically long because of the demand, blocks on the portals and frequent changes to their pages, which required quick diagnosis and fixes.

As part of the team in charge, I helped to significantly reduce the backlog during the internship, making the process more available and reliable for clients.
In systems development, I worked with Laravel on the front end and back end, building APIs and business logic. The stack included MySQL, MongoDB for the queues, Docker for consistent environments and Git for version control and delivery.'),
  ('Integração que mantém estoque e preços da loja virtual sincronizados com o ERP da empresa. Feita em Python, envia à Magazord só o que mudou e avisa por e-mail quando algo falha. Em produção.',
   'Integration that keeps the online store''s stock and prices in sync with the company''s ERP. Built in Python, it sends only what changed to Magazord and sends an email alert when something fails. In production.'),
  ('Atuei na validação técnica e construção da primeira fase do MVP de uma plataforma SaaS para treinamento de pronúncia em inglês. Minha missão foi assumir e estabilizar o motor de processamento backend, focado em análise acústica científica. Utilizando Python, Praat (Parselmouth) e NumPy, desenvolvi algoritmos matemáticos para o rastreamento de formantes vocálicos (abertura de boca e posição da língua) e cálculo de entonação (Pitch/F0). O sistema compara o áudio do aluno com o de falantes nativos, aplicando filtros de suavização para gerar um feedback visual pedagógico de alta precisão. Além de toda a lógica do motor fonético, integrei a aplicação ao Supabase para persistência dos dados e conteinerizei todo o ambiente com Docker. O resultado foi a entrega de um core engine analítico robusto e funcional, validando a viabilidade técnica do produto para o cliente e deixando a arquitetura pronta para a futura integração web.',
   'I worked on the technical validation and first phase of the MVP of a SaaS platform for English pronunciation training. My job was to take over and stabilize the back-end processing engine, which does acoustic analysis. Using Python, Praat (Parselmouth) and NumPy, I developed algorithms that track vowel formants (mouth opening and tongue position) and calculate intonation (pitch/F0). The system compares the student''s audio with native speakers and applies smoothing filters to generate visual feedback. I also integrated the application with Supabase to store the data and containerized the environment with Docker. The result was a working analysis engine that proved the product was technically viable and left the architecture ready for a future web integration.'),
  ('Monitor de Web Design',
   'Web Design Teaching Assistant'),
  ('Estudar no Instituto Federal Catarinense (IFC) – Campus Blumenau foi uma experiência transformadora. Durante o ensino médio integrado ao curso técnico em Informática, desenvolvi uma base sólida em programação, explorando áreas como desenvolvimento web, banco de dados, redes de computadores e programação orientada a objetos.

Uma das experiências mais marcantes foi atuar como monitor de web design, auxiliando outros alunos no aprendizado de HTML, CSS, JavaScript e design responsivo. Essa oportunidade não apenas reforçou meus conhecimentos técnicos, mas também me ensinou a importância da comunicação e do trabalho em equipe.

O IFC me proporcionou um ambiente dinâmico, onde aprendi a resolver problemas e desenvolver projetos reais. A combinação entre teoria e prática fortaleceu minha capacidade de análise e despertou ainda mais meu interesse pelo desenvolvimento de software.

Essa jornada foi essencial para minha decisão de seguir carreira na área de tecnologia.',
   'Studying at Instituto Federal Catarinense (IFC), Blumenau campus, was a turning point for me. In a high school program combined with technical training in IT, I built a solid foundation in programming, covering web development, databases, computer networks and object-oriented programming.

One of the highlights was working as a web design teaching assistant, helping other students learn HTML, CSS, JavaScript and responsive design. It strengthened my technical knowledge and taught me the importance of communication and teamwork.

IFC gave me a dynamic environment where I learned to solve problems and build real projects. Combining theory and practice sharpened my analytical skills and deepened my interest in software development.

That experience was key to my decision to pursue a career in technology.'),
  ('Bacharelado em Ciência da Computação',
   'Bachelor''s degree in Computer Science'),
  ('Técnico em Informática integrado ao Ensino Médio',
   'Technical diploma in IT, combined with high school'),
  ('Desenvolvimento web',
   'Web development'),
  ('Sites e sistemas completos, da ideia à publicação. Cuido do que o usuário vê na tela e de tudo o que roda por trás, com páginas rápidas e que funcionam bem no computador e no celular.',
   'Complete websites and systems, from idea to launch. I take care of what users see and everything that runs behind it, with fast pages that work well on desktop and mobile.'),
  ('Aplicações sob medida',
   'Custom applications'),
  ('Soluções criadas a partir da necessidade de cada negócio. Entendo o problema primeiro, organizo as etapas e entrego uma ferramenta simples de usar no dia a dia.',
   'Solutions built around what each business needs. I understand the problem first, plan the steps and deliver a tool that is simple to use every day.'),
  ('Automação e integrações',
   'Automation and integrations'),
  ('Tarefas repetitivas feitas sozinhas e sistemas que trocam informações entre si. Menos trabalho manual, menos erro e mais tempo para o que importa.',
   'Repetitive tasks that run on their own and systems that share data with each other. Less manual work, fewer errors and more time for what matters.'),
  ('Manutenção e evolução',
   'Maintenance and improvements'),
  ('Correções, melhorias e novas funções em sistemas que já existem. Analiso o código atual, resolvo a causa do problema e deixo tudo mais fácil de manter.',
   'Fixes, improvements and new features for existing systems. I study the current code, solve the root cause and leave everything easier to maintain.'),
  ('E-mail',
   'Email')
on conflict (pt_md5) do update set en = excluded.en;
