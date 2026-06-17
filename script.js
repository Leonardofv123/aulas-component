/* =====================================================================
   App Inatel · Mercado de Trabalho — lógica da interface
   Simula a tarefa de ponta a ponta: login → início → vagas → filtros →
   detalhes → currículo → confirmação → acompanhamento de status.
   Baseado no Diagrama de Classes (Aluno, Vaga, Empresa, FiltroBusca,
   Candidatura, Notificacao) e na HTA da funcionalidade.
   Autor: Leonardo Fabricio Vieira Fernandes
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. DADOS — Aluno (logado) · classe Aluno do diagrama
   --------------------------------------------------------------------- */
const aluno = {
  nome: "Leonardo Fabricio Vieira Fernandes",
  primeiroNome: "Leonardo",
  curso: "Engenharia de Software",
  periodo: 7,                                   // usado p/ verificar compatibilidade
  matricula: "356",
  email: "leonardo.fernandes@ges.inatel.br",
  cr: 8.4,
  // Currículo (classe Curriculo) — importado do registro acadêmico do Inatel
  curriculo: {
    formacao: "Engenharia de Software · Inatel · 7º período (CR 8.4)",
    resumo: "Estudante de Eng. de Software focado em Cloud e back-end. Experiência com APIs, contêineres e CI/CD.",
    habilidades: ["Python", "JavaScript", "React", "SQL", "Azure", "Docker"],
    idiomas: ["Português (nativo)", "Inglês (intermediário)"],
    atualizadoEm: "10/06/2026"
  }
};

/* ---------------------------------------------------------------------
   2. DADOS — Empresas · classe Empresa
   logoURL substituído por monograma estilizado (sem reproduzir marcas)
   --------------------------------------------------------------------- */
const empresas = {
  aws:      { nome: "AWS",      classe: "emp-aws",      badge: "aws", parceira: true,  setor: "Cloud / Tecnologia" },
  google:   { nome: "Google",   classe: "emp-google",   badge: "G",   parceira: true,  setor: "Tecnologia" },
  apple:    { nome: "Apple",    classe: "emp-apple",     badge: "A",   parceira: false, setor: "Tecnologia" },
  huawei:   { nome: "Huawei",   classe: "emp-huawei",   badge: "H",   parceira: true,  setor: "Telecomunicações" },
  ericsson: { nome: "Ericsson", classe: "emp-ericsson", badge: "E",   parceira: true,  setor: "Telecomunicações" },
  nubank:   { nome: "Nubank",   classe: "emp-nubank",   badge: "N",   parceira: false, setor: "Fintech" },
  picpay:   { nome: "PicPay",   classe: "emp-picpay",   badge: "P",   parceira: true,  setor: "Fintech" }
};

/* ---------------------------------------------------------------------
   3. DADOS — Vagas · classe Vaga
   >>> EDITE AQUI as descrições/requisitos das vagas <<<
   area: "Engenharia / TI" | "Telecomunicações" | "Administração"
   tipo: "Estágio" | "Trainee" | "Júnior"   ·   modalidade: "Presencial" | "Remoto" | "Híbrido"
   periodoMinimo: período mínimo exigido (a compatibilidade usa aluno.periodo)
   --------------------------------------------------------------------- */
const vagas = [
  {
    id: 1, empresa: "aws", titulo: "Estágio em Cloud & DevOps",
    local: "São Paulo · SP", tipo: "Estágio", modalidade: "Remoto",
    area: "Engenharia / TI", periodoMinimo: 5, carga: "30h/sem", prazo: "30/06/2026",
    descricao: "Atue com a equipe de infraestrutura na automação de ambientes em nuvem, provisionamento com IaC e monitoramento de aplicações.",
    requisitos: ["Cursando a partir do 5º período", "Conhecimento em Linux e redes", "Noções de Docker e CI/CD", "Inglês para leitura técnica"],
    beneficios: ["Bolsa-auxílio + VR", "Certificações AWS pagas", "Plano de saúde"]
  },
  {
    id: 2, empresa: "google", titulo: "Estágio em Engenharia de Software",
    local: "Belo Horizonte · MG", tipo: "Estágio", modalidade: "Híbrido",
    area: "Engenharia / TI", periodoMinimo: 6, carga: "30h/sem", prazo: "12/07/2026",
    descricao: "Desenvolva e mantenha serviços de back-end de larga escala, escrevendo código limpo, testável e bem documentado.",
    requisitos: ["Cursando a partir do 6º período", "Lógica e estruturas de dados", "Uma linguagem: Python, Java ou Go", "Inglês intermediário"],
    beneficios: ["Bolsa competitiva", "Mentoria com engenheiros", "Auxílio home office"]
  },
  {
    id: 3, empresa: "huawei", titulo: "Estágio em Redes e Telecomunicações",
    local: "Campinas · SP", tipo: "Estágio", modalidade: "Híbrido",
    area: "Telecomunicações", periodoMinimo: 5, carga: "30h/sem", prazo: "05/07/2026",
    descricao: "Apoie projetos de infraestrutura de redes, testes de equipamentos e documentação técnica de soluções de telecom.",
    requisitos: ["Cursando a partir do 5º período", "Fundamentos de redes (TCP/IP)", "Interesse em 5G", "Inglês para leitura técnica"],
    beneficios: ["Bolsa-auxílio", "VT e VR", "Treinamentos técnicos"]
  },
  {
    id: 4, empresa: "ericsson", titulo: "Trainee em Redes 5G",
    local: "Indaiatuba · SP", tipo: "Trainee", modalidade: "Presencial",
    area: "Telecomunicações", periodoMinimo: 7, carga: "40h/sem", prazo: "20/07/2026",
    descricao: "Programa de 18 meses formando especialistas em redes móveis de nova geração, com rodízio entre áreas técnicas.",
    requisitos: ["Formando ou recém-formado", "Conhecimento em telecom/redes", "Disponibilidade para viagens", "Inglês avançado"],
    beneficios: ["Salário de trainee", "Plano de carreira", "Plano de saúde e odontológico"]
  },
  {
    id: 5, empresa: "nubank", titulo: "Estágio em Engenharia de Dados",
    local: "Remoto · Brasil", tipo: "Estágio", modalidade: "Remoto",
    area: "Engenharia / TI", periodoMinimo: 6, carga: "30h/sem", prazo: "15/07/2026",
    descricao: "Construa pipelines de dados, dashboards e modelos que apoiam decisões de produto e prevenção a fraudes.",
    requisitos: ["Cursando a partir do 6º período", "SQL e Python", "Noções de estatística", "Inglês intermediário"],
    beneficios: ["Bolsa + NuCard", "Equipamento fornecido", "Horário flexível"]
  },
  {
    id: 6, empresa: "picpay", titulo: "Dev Júnior Front-end",
    local: "Remoto · Brasil", tipo: "Júnior", modalidade: "Remoto",
    area: "Engenharia / TI", periodoMinimo: 6, carga: "40h/sem", prazo: "08/07/2026",
    descricao: "Implemente interfaces responsivas e acessíveis no app, em parceria com design e produto.",
    requisitos: ["A partir do 6º período ou formado", "React e JavaScript", "HTML/CSS sólidos", "Versionamento com Git"],
    beneficios: ["Salário CLT", "PicPay benefícios", "Day off no aniversário"]
  },
  {
    id: 7, empresa: "apple", titulo: "Trainee em Desenvolvimento iOS",
    local: "São Paulo · SP", tipo: "Trainee", modalidade: "Presencial",
    area: "Engenharia / TI", periodoMinimo: 8, carga: "40h/sem", prazo: "25/07/2026",
    descricao: "Programa de formação em desenvolvimento de aplicativos para o ecossistema iOS com Swift e SwiftUI.",
    requisitos: ["Formando (8º período+) ou formado", "Swift ou outra linguagem moderna", "Portfólio de apps é diferencial", "Inglês avançado"],
    beneficios: ["Salário de trainee", "Equipamento Apple", "Plano de saúde premium"]
  }
];

/* ---------------------------------------------------------------------
   4. ESTADO da aplicação (classe FiltroBusca + listas dinâmicas)
   --------------------------------------------------------------------- */
const estado = {
  filtro: { palavra: "", tipo: "Todos", areas: [], modalidades: [], soParceiras: false },
  vagaAtual: null,
  candidaturas: [
    // Candidaturas de exemplo (mostra a tela já com histórico)
    { id: 101, vagaId: 4, status: "Entrevista",  data: "02/06/2026", etapa: 2 },
    { id: 102, vagaId: 6, status: "Finalizado",  data: "20/05/2026", etapa: 3 }
  ],
  notificacoes: [
    { id: 1, tipo: "vaga",   titulo: "Nova vaga compatível", msg: "AWS abriu Estágio em Cloud & DevOps no seu perfil.", data: "Hoje · 09:12", lida: false },
    { id: 2, tipo: "status", titulo: "Candidatura atualizada", msg: "Ericsson · sua candidatura avançou para Entrevista.", data: "Ontem · 16:40", lida: false }
  ]
};

/* Etapas do acompanhamento (Candidatura.atualizarStatus) */
const ETAPAS = ["Recebida", "Em análise", "Entrevista", "Resultado"];

/* ---------------------------------------------------------------------
   5. HELPERS
   --------------------------------------------------------------------- */
const $  = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
const empresaDe = v => empresas[v.empresa];
const vagaPorId = id => vagas.find(v => v.id === id);

// Vaga.verificarCompatibilidade(aluno)
function compativel(vaga) { return aluno.periodo >= vaga.periodoMinimo; }

function logoEmpresaHTML(empKey, grande = false) {
  const e = empresas[empKey];
  return `<div class="logo-emp ${e.classe} ${grande ? "grande" : ""}">${e.badge}</div>`;
}

/* ---------------------------------------------------------------------
   6. NAVEGAÇÃO entre telas
   --------------------------------------------------------------------- */
const hooks = {                       // renderização sob demanda por tela
  "tela-vagas": renderVagas,
  "tela-curriculo": renderCurriculo,
  "tela-candidaturas": renderCandidaturas,
  "tela-perfil": renderPerfil
};
const navDe = {                       // qual item do bottom-nav destacar
  "tela-inicio": "inicio", "tela-vagas": "vagas",
  "tela-candidaturas": "candidaturas", "tela-perfil": "perfil"
};
// Telas que usam o header global (logo + sino + perfil) e o menu inferior
const TELAS_NAV = ["tela-inicio", "tela-vagas", "tela-candidaturas", "tela-perfil"];

function irPara(id, opts = {}) {
  $$(".screen").forEach(s => s.classList.remove("active"));
  const tela = document.getElementById(id);
  tela.classList.add("active");
  const corpo = tela.querySelector(".screen-corpo");
  if (corpo) corpo.scrollTop = 0;
  if (hooks[id]) hooks[id]();
  // mostra/esconde header global e menu inferior
  const mostrarNav = TELAS_NAV.includes(id);
  $("#header-padrao").style.display = mostrarNav ? "flex" : "none";
  $("#bottom-nav").style.display    = mostrarNav ? "flex" : "none";
  // destaca item do menu inferior
  $$(".nav-item").forEach(n => n.classList.toggle("ativo", n.dataset.alvo === navDe[id]));
  if (opts.toast) toast(opts.toast.txt, opts.toast.tipo);
}

/* ---------------------------------------------------------------------
   7. LOGIN (classe AppInatel.login)
   --------------------------------------------------------------------- */
function fazerLogin() {
  const campoEmail = $("#campo-email");
  const campoSenha = $("#campo-senha");
  const email = $("#in-email").value.trim();
  const senha = $("#in-senha").value.trim();
  let ok = true;

  // Validação + feedback de input
  campoEmail.classList.remove("invalido");
  campoSenha.classList.remove("invalido");
  if (!email.includes("@")) { campoEmail.classList.add("invalido"); ok = false; }
  if (senha.length < 4)     { campoSenha.classList.add("invalido"); ok = false; }
  if (!ok) return;

  // Processamento simulado
  const btn = $("#btn-entrar");
  btn.classList.add("carregando"); btn.disabled = true;
  setTimeout(() => {
    btn.classList.remove("carregando"); btn.disabled = false;
    irPara("tela-inicio");
    toast(`Bem-vindo, ${aluno.primeiroNome}!`, "ok");
  }, 1100);
}

/* ---------------------------------------------------------------------
   8. TELA VAGAS — lista com filtros, busca e compatibilidade
   --------------------------------------------------------------------- */
function vagasFiltradas() {
  const f = estado.filtro;
  return vagas.filter(v => {
    const e = empresaDe(v);
    if (f.tipo !== "Todos" && v.tipo !== f.tipo) return false;
    if (f.areas.length && !f.areas.includes(v.area)) return false;
    if (f.modalidades.length && !f.modalidades.includes(v.modalidade)) return false;
    if (f.soParceiras && !e.parceira) return false;
    if (f.palavra) {
      const alvo = (v.titulo + " " + e.nome + " " + v.area).toLowerCase();
      if (!alvo.includes(f.palavra.toLowerCase())) return false;
    }
    return true;
  });
}

function renderVagas() {
  const lista = $("#lista-vagas");
  // skeleton de carregamento (processamento)
  lista.innerHTML = Array(3).fill(`
    <div class="card skeleton-card">
      <div class="sk sk-logo"></div>
      <div style="flex:1">
        <div class="sk sk-l" style="width:70%"></div>
        <div class="sk sk-l" style="width:45%"></div>
        <div class="sk sk-l" style="width:60%;height:18px;margin-top:10px"></div>
      </div>
    </div>`).join("");

  setTimeout(() => {
    const res = vagasFiltradas();
    if (!res.length) {
      lista.innerHTML = `<div class="vazio"><span class="em">🔍</span>
        <p>Nenhuma vaga encontrada com esses filtros.<br>Tente ajustar a busca.</p></div>`;
      return;
    }
    lista.innerHTML = res.map(v => {
      const e = empresaDe(v);
      const comp = compativel(v);
      const selo = comp
        ? `<span class="selo-compat">✓ Compatível com seu perfil</span>`
        : `<span class="selo-bloq">! Exige ${v.periodoMinimo}º período</span>`;
      return `
        <div class="card vaga-card" onclick="abrirVaga(${v.id})">
          ${logoEmpresaHTML(v.empresa)}
          <div class="vaga-info">
            <div class="vaga-titulo">${v.titulo}</div>
            <div class="vaga-empresa">${e.nome} · ${v.local}</div>
            <div class="vaga-tags">
              <span class="mini-tag tipo">${v.tipo}</span>
              <span class="mini-tag">${v.modalidade}</span>
              ${e.parceira ? `<span class="mini-tag">Parceira Inatel</span>` : ``}
            </div>
            ${selo}
          </div>
        </div>`;
    }).join("");
  }, 550);

  // chips de tipo refletem o estado
  $$("#chips-tipo .chip").forEach(c => c.classList.toggle("ativo", c.dataset.tipo === estado.filtro.tipo));
  // marca o botão de filtros se houver filtro avançado ativo
  const f = estado.filtro;
  const qtd = f.areas.length + f.modalidades.length + (f.soParceiras ? 1 : 0);
  const btn = $("#btn-abrir-filtros");
  btn.classList.toggle("com-filtro", qtd > 0);
  $("#filtros-qtd").textContent = qtd;
}

function setTipo(tipo) { estado.filtro.tipo = tipo; renderVagas(); }
function buscarVagas(v) { estado.filtro.palavra = v; renderVagas(); }

/* ---------------------------------------------------------------------
   9. FILTROS (classe FiltroBusca.aplicar / limpar)
   --------------------------------------------------------------------- */
function abrirFiltros() {
  const f = estado.filtro;
  $$("#tela-filtros .opcao[data-area]").forEach(o => o.classList.toggle("sel", f.areas.includes(o.dataset.area)));
  $$("#tela-filtros .opcao[data-mod]").forEach(o => o.classList.toggle("sel", f.modalidades.includes(o.dataset.mod)));
  $("#chk-parceiras").checked = f.soParceiras;
  irPara("tela-filtros");
}
function toggleOpcao(el) { el.classList.toggle("sel"); }
function aplicarFiltros() {
  estado.filtro.areas = $$("#tela-filtros .opcao[data-area].sel").map(o => o.dataset.area);
  estado.filtro.modalidades = $$("#tela-filtros .opcao[data-mod].sel").map(o => o.dataset.mod);
  estado.filtro.soParceiras = $("#chk-parceiras").checked;
  irPara("tela-vagas", { toast: { txt: "Filtros aplicados", tipo: "ok" } });
}
function limparFiltros() {
  estado.filtro.areas = []; estado.filtro.modalidades = []; estado.filtro.soParceiras = false;
  $$("#tela-filtros .opcao").forEach(o => o.classList.remove("sel"));
  $("#chk-parceiras").checked = false;
  toast("Filtros limpos");
}

/* ---------------------------------------------------------------------
   10. DETALHES DA VAGA
   --------------------------------------------------------------------- */
function abrirVaga(id) {
  const v = vagaPorId(id);
  estado.vagaAtual = v;
  const e = empresaDe(v);
  const comp = compativel(v);
  const jaCand = estado.candidaturas.some(c => c.vagaId === id);

  let aviso = "";
  let botao = "";
  if (jaCand) {
    botao = `<button class="btn btn-secundario" onclick="irPara('tela-candidaturas')">Você já se candidatou — ver status</button>`;
  } else if (comp) {
    botao = `<button class="btn" onclick="irConfirmar()">Candidatar-se</button>`;
  } else {
    // HTA — recomendação 4: bloquear com explicação
    aviso = `<div class="aviso-bloq"><span class="ico">⚠️</span>
      <div>Esta vaga exige a partir do <strong>${v.periodoMinimo}º período</strong>.
      Você está no ${aluno.periodo}º — a candidatura abre quando você atingir o requisito.</div></div>`;
    botao = `<button class="btn" disabled style="opacity:.55">Requisito de período não atingido</button>`;
  }

  $("#det-conteudo").innerHTML = `
    <div class="card">
      <div class="det-topo">
        ${logoEmpresaHTML(v.empresa, true)}
        <div>
          <div class="vaga-titulo">${v.titulo}</div>
          <div class="vaga-empresa">${e.nome} · ${v.local}</div>
        </div>
      </div>
      <div class="vaga-tags" style="margin-top:14px">
        <span class="mini-tag tipo">${v.tipo}</span>
        <span class="mini-tag">${v.modalidade}</span>
        <span class="mini-tag">${v.carga}</span>
        ${comp ? `<span class="selo-compat">✓ Compatível</span>` : ``}
      </div>
    </div>

    <div class="card">
      <div class="det-meta">
        <div>Setor<strong>${e.setor}</strong></div>
        <div>Período mín.<strong>${v.periodoMinimo}º</strong></div>
        <div>Prazo<strong>${v.prazo}</strong></div>
      </div>
    </div>

    <div class="card">
      <div class="det-bloco"><h4>Descrição</h4><p>${v.descricao}</p></div>
      <div class="det-bloco"><h4>Requisitos</h4>
        <ul class="lista-check">${v.requisitos.map(r => `<li>${r}</li>`).join("")}</ul>
      </div>
      <div class="det-bloco"><h4>Benefícios</h4>
        <ul class="lista-check lista-bullet">${v.beneficios.map(b => `<li>${b}</li>`).join("")}</ul>
      </div>
    </div>

    ${aviso ? `<div style="margin-top:14px">${aviso}</div>` : ``}
    <div class="barra-acao">${botao}</div>
  `;
  irPara("tela-detalhes");
}

/* ---------------------------------------------------------------------
   11. CONFIRMAR CANDIDATURA (classe Candidatura.enviar)
   --------------------------------------------------------------------- */
function irConfirmar() {
  const v = estado.vagaAtual; const e = empresaDe(v);
  $("#confirma-conteudo").innerHTML = `
    <div class="card">
      <div class="resumo-vaga">
        ${logoEmpresaHTML(v.empresa)}
        <div>
          <div class="vaga-titulo" style="font-size:14px">${v.titulo}</div>
          <div class="vaga-empresa" style="margin:2px 0 0">${e.nome} · ${v.local}</div>
        </div>
      </div>
      <div class="anexo">
        <span class="ico-pdf">📄</span>
        <div>
          <div style="font-weight:600">Currículo do App Inatel</div>
          <div style="font-size:11px;color:var(--texto-2)">Gerado a partir do seu perfil acadêmico</div>
        </div>
        <span class="ok">✓ Anexado</span>
      </div>
      <div class="campo" style="margin-top:16px">
        <label>Mensagem ao recrutador (opcional)</label>
        <textarea id="in-carta" rows="4" placeholder="Conte por que você é uma boa escolha para esta vaga..."></textarea>
      </div>
    </div>
    <div class="barra-acao">
      <button class="btn" id="btn-confirmar" onclick="confirmarCandidatura()">
        <span class="btn-spinner"></span><span class="btn-label">Confirmar candidatura</span>
      </button>
    </div>`;
  irPara("tela-confirmar");
}

function confirmarCandidatura() {
  const btn = $("#btn-confirmar");
  btn.classList.add("carregando"); btn.disabled = true;
  // Processamento simulado do envio
  setTimeout(() => {
    const v = estado.vagaAtual; const e = empresaDe(v);
    const nova = {
      id: Date.now(), vagaId: v.id, status: "Em análise",
      data: new Date().toLocaleDateString("pt-BR"), etapa: 1
    };
    estado.candidaturas.unshift(nova);
    // Notificação automática (HTA — recomendação 5)
    estado.notificacoes.unshift({
      id: Date.now() + 1, tipo: "status",
      titulo: "Candidatura enviada",
      msg: `${e.nome} · ${v.titulo} — status: Em análise.`,
      data: "Agora", lida: false
    });
    atualizarBadges();
    // tela de sucesso
    $("#sucesso-txt").textContent = `Sua candidatura para ${v.titulo} na ${e.nome} foi enviada. Você pode acompanhar o status em Candidaturas.`;
    irPara("tela-sucesso");
  }, 1300);
}

/* ---------------------------------------------------------------------
   12. CURRÍCULO (classe Curriculo.editar / salvar)
   --------------------------------------------------------------------- */
function renderCurriculo() {
  const c = aluno.curriculo;
  $("#cv-conteudo").innerHTML = `
    <div class="card">
      <div class="perfil-topo">
        <div class="avatar"><img src="foto-perfil.jpg" alt="Foto de Leonardo"></div>
        <div>
          <div class="nome">${aluno.nome}</div>
          <div class="curso">${aluno.curso} · ${aluno.periodo}º período</div>
          <span class="badge-importado">⬇ Dados importados do Inatel</span>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="det-bloco" style="margin-top:0"><h4>Resumo profissional</h4>
        <p id="cv-resumo">${c.resumo}</p></div>
      <div class="det-bloco"><h4>Formação</h4><p>${c.formacao}</p></div>
    </div>
    <div class="card">
      <h4 style="font-size:13px;margin-bottom:10px">Habilidades</h4>
      <div class="skills" id="cv-skills">
        ${c.habilidades.map((s, i) => `<span class="skill">${s}<span class="x" onclick="removerSkill(${i})">×</span></span>`).join("")}
      </div>
      <div class="add-skill">
        <input id="in-skill" placeholder="Adicionar habilidade" onkeydown="if(event.key==='Enter')adicionarSkill()">
        <button class="btn" onclick="adicionarSkill()">+</button>
      </div>
    </div>
    <div class="card">
      <h4 style="font-size:13px;margin-bottom:10px">Idiomas</h4>
      <div class="skills">${c.idiomas.map(i => `<span class="skill" style="background:#eef0f2;color:var(--texto-2)">${i}</span>`).join("")}</div>
      <div class="atualizado">Atualizado em ${c.atualizadoEm}</div>
    </div>
    <div style="margin-top:14px"><button class="btn btn-fantasma" onclick="salvarCurriculo()">Salvar currículo</button></div>`;
}
function adicionarSkill() {
  const inp = $("#in-skill"); const val = inp.value.trim();
  if (!val) return;
  aluno.curriculo.habilidades.push(val);
  inp.value = "";
  renderCurriculo();
  toast("Habilidade adicionada", "ok");
}
function removerSkill(i) { aluno.curriculo.habilidades.splice(i, 1); renderCurriculo(); }
function salvarCurriculo() {
  const resumo = $("#cv-resumo");
  aluno.curriculo.atualizadoEm = new Date().toLocaleDateString("pt-BR");
  renderCurriculo();
  toast("Currículo salvo com sucesso", "ok");
}

/* ---------------------------------------------------------------------
   13. MINHAS CANDIDATURAS + acompanhamento de status
   --------------------------------------------------------------------- */
const classeStatus = {
  "Em análise": "st-analise", "Entrevista": "st-entrevista",
  "Aprovado": "st-aprovado", "Finalizado": "st-finalizado", "Recusado": "st-recusado"
};

function renderCandidaturas() {
  const lista = $("#lista-candidaturas");
  if (!estado.candidaturas.length) {
    lista.innerHTML = `<div class="vazio"><span class="em">📭</span>
      <p>Você ainda não se candidatou a nenhuma vaga.<br>
      <span style="color:var(--azul);font-weight:600;cursor:pointer" onclick="irPara('tela-vagas')">Ver vagas disponíveis →</span></p></div>`;
    return;
  }
  lista.innerHTML = estado.candidaturas.map(c => {
    const v = vagaPorId(c.vagaId); const e = empresaDe(v);
    return `
      <div class="card cand-card" onclick="abrirAcompanhamento(${c.id})">
        ${logoEmpresaHTML(v.empresa)}
        <div class="vaga-info">
          <div class="vaga-titulo" style="font-size:13px">${v.titulo}</div>
          <div class="vaga-empresa" style="margin:2px 0 0">${e.nome} · ${c.data}</div>
        </div>
        <span class="status-tag ${classeStatus[c.status]}">${c.status}</span>
      </div>`;
  }).join("");
}

function abrirAcompanhamento(id) {
  const c = estado.candidaturas.find(x => x.id === id);
  const v = vagaPorId(c.vagaId); const e = empresaDe(v);
  const etapaAtual = c.status === "Finalizado" ? 3 : c.etapa;
  $("#acomp-conteudo").innerHTML = `
    <div class="card">
      <div class="resumo-vaga" style="border:none;padding-bottom:0">
        ${logoEmpresaHTML(v.empresa)}
        <div>
          <div class="vaga-titulo" style="font-size:14px">${v.titulo}</div>
          <div class="vaga-empresa" style="margin:2px 0 0">${e.nome} · ${v.local}</div>
        </div>
      </div>
    </div>
    <div class="card">
      <h4 style="font-size:13px;margin-bottom:14px">Acompanhamento</h4>
      <div class="timeline">
        ${ETAPAS.map((et, i) => {
          const cls = i < etapaAtual ? "feito" : i === etapaAtual ? "atual" : "";
          const data = i <= etapaAtual ? c.data : "—";
          const rotulo = (i === 3 && c.status === "Finalizado") ? "Resultado · processo encerrado" : et;
          return `<div class="tl-item ${cls}">
            <div class="tl-ponto"></div>
            <div class="tl-texto"><div class="t">${rotulo}</div><div class="d">${i <= etapaAtual ? "Concluído" : "Pendente"}</div></div>
          </div>`;
        }).join("")}
      </div>
    </div>
    <div style="margin-top:6px"><button class="btn btn-secundario" onclick="irPara('tela-candidaturas')">Voltar às candidaturas</button></div>`;
  irPara("tela-acompanhamento");
}

/* ---------------------------------------------------------------------
   14. PERFIL
   --------------------------------------------------------------------- */
function renderPerfil() {
  $("#perfil-conteudo").innerHTML = `
    <div class="card">
      <div class="perfil-topo">
        <div class="avatar"><img src="foto-perfil.jpg" alt="Foto de Leonardo"></div>
        <div>
          <div class="nome">${aluno.nome}</div>
          <div class="curso">${aluno.curso} · ${aluno.periodo}º período</div>
          <div class="curso" style="margin-top:2px">Matrícula ${aluno.matricula}</div>
        </div>
      </div>
    </div>
    <div class="card">
      <ul class="menu-lista">
        <li onclick="irPara('tela-curriculo')"><span class="ico">📄</span> Meu currículo <span class="seta">›</span></li>
        <li onclick="irPara('tela-candidaturas')"><span class="ico">📋</span> Minhas candidaturas <span class="seta">›</span></li>
        <li onclick="abrirNotificacoes()"><span class="ico">🔔</span> Notificações <span class="seta">›</span></li>
        <li onclick="toast('Tela ilustrativa do protótipo')"><span class="ico">⚙️</span> Configurações <span class="seta">›</span></li>
        <li onclick="sair()"><span class="ico" style="color:var(--vermelho)">⎋</span> Sair <span class="seta">›</span></li>
      </ul>
    </div>`;
}
function sair() {
  $("#in-senha").value = "";
  irPara("tela-login");
  toast("Sessão encerrada");
}

/* ---------------------------------------------------------------------
   15. NOTIFICAÇÕES (classe Notificacao)
   --------------------------------------------------------------------- */
function abrirNotificacoes() {
  renderNotificacoes();
  $("#painel-notif").classList.add("aberto");
  $("#painel-fundo").classList.add("aberto");
}
function fecharNotificacoes() {
  $("#painel-notif").classList.remove("aberto");
  $("#painel-fundo").classList.remove("aberto");
  estado.notificacoes.forEach(n => n.lida = true);   // marcarComoLida
  atualizarBadges();
}
function renderNotificacoes() {
  const c = $("#painel-corpo");
  if (!estado.notificacoes.length) {
    c.innerHTML = `<div class="vazio"><span class="em">🔔</span><p>Sem notificações por enquanto.</p></div>`;
    return;
  }
  c.innerHTML = estado.notificacoes.map(n => `
    <div class="notif ${n.lida ? "" : "nao-lida"}">
      <div class="n-ico ${n.tipo}">${n.tipo === "vaga" ? "💼" : "📣"}</div>
      <div>
        <div class="n-titulo">${n.titulo}</div>
        <div class="n-msg">${n.msg}</div>
        <div class="n-data">${n.data}</div>
      </div>
    </div>`).join("");
}

/* ---------------------------------------------------------------------
   16. BADGES (contagens dinâmicas)
   --------------------------------------------------------------------- */
function atualizarBadges() {
  const naoLidas = estado.notificacoes.filter(n => !n.lida).length;
  const bn = $("#badge-notif");
  bn.textContent = naoLidas; bn.style.display = naoLidas ? "flex" : "none";

  const bc = $("#nav-badge-cand");
  const ativas = estado.candidaturas.filter(c => c.status === "Em análise" || c.status === "Entrevista").length;
  bc.textContent = ativas; bc.style.display = ativas ? "flex" : "none";

  // badge de vagas novas no card do início e no menu
  const novas = vagas.filter(v => compativel(v)).length;
  $("#contagem-vagas").textContent = `${novas} vagas no seu perfil`;
}

/* ---------------------------------------------------------------------
   17. TOAST (feedback rápido)
   --------------------------------------------------------------------- */
function toast(txt, tipo = "") {
  const zona = $("#toast-zona");
  const el = document.createElement("div");
  el.className = `toast ${tipo}`;
  const ic = tipo === "ok" ? "✓" : tipo === "aviso" ? "!" : "•";
  el.innerHTML = `<span class="ic">${ic}</span>${txt}`;
  zona.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

/* ---------------------------------------------------------------------
   18. INICIALIZAÇÃO
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  atualizarBadges();
  // chips de tipo
  $$("#chips-tipo .chip").forEach(c => c.addEventListener("click", () => setTipo(c.dataset.tipo)));
  // pré-preenche o login para facilitar a demonstração
  $("#in-email").value = aluno.email;
  $("#in-senha").value = "••••••";
});
