// ─────────────────────────────────────────
//  Terminal Portfolio — Arthur Calebe
//  Navegue com os comandos abaixo.
// ─────────────────────────────────────────

const output  = document.getElementById('output');
const input   = document.getElementById('cmd-input');
const history = [];
let historyIndex = -1;

// ── Banco de dados do perfil ──────────────
const DATA = {
  name:    'Arthur Calebe',
  handle:  'ryomensinuka',
  role:    'Web Developer',
  status:  'Estudante de Eletrônica & C',
  about: [
    'Desenvolvedor web com foco em HTML, CSS e JavaScript.',
    'Estudante de Eletrônica e C no curso técnico.',
    'Meu interesse em segurança: web security e pentesting.',
    'Construindo consistência, um commit por vez.',
  ],
  skills: {
    'Frontend'  : ['HTML', 'CSS', 'JavaScript'],
    'Aprendendo': ['C', 'Eletrônica'],
    'Segurança' : ['Web Security', 'Pentesting (estudando)'],
  },
  contact: {
    'GitHub' : 'https://github.com/ryomensinuka',
    'Email'  : 'arthur.calebersilva@gmail.com',
  },
  projects: [
    { name: 'terminal-portfolio',   desc: 'Este site - portfolio em estilo terminal',        tech: 'HTML · CSS · JS' },
    { name: 'ohms-law-calculator',  desc: 'Calculadora da Lei de Ohm com UI limpa',           tech: 'HTML · CSS · JS' },
    { name: 'anime-quote-generator',desc: 'Gerador de frases de animes via API',              tech: 'HTML · CSS · JS · API' },
  ],
};

// ── Comandos disponíveis ──────────────────
const COMMANDS = {

  help() {
    return [
      { t: 'title', v: '┌── lista de comandos ──────────────────────┐' },
      { t: 'info',  v: '  whoami       - quem sou eu'               },
      { t: 'info',  v: '  about        - sobre mim'                 },
      { t: 'info',  v: '  skills       - minhas habilidades'        },
      { t: 'info',  v: '  projects     - projetos públicos'         },
      { t: 'info',  v: '  contact      - como me encontrar'         },
      { t: 'info',  v: '  clear        - limpar o terminal'         },
      { t: 'title', v: '└───────────────────────────────────────────┘' },
    ];
  },

  whoami() {
    return [
      { t: 'ok',   v: `  ${DATA.name} · @${DATA.handle}` },
      { t: 'info', v: `  ${DATA.role}` },
      { t: 'dim',  v: `  ${DATA.status}` },
    ];
  },

  about() {
    return [
      { t: 'title', v: '// about.txt' },
      ...DATA.about.map(l => ({ t: 'info', v: `  ${l}` })),
    ];
  },

  skills() {
    const lines = [{ t: 'title', v: '// skills.txt' }];
    for (const [cat, list] of Object.entries(DATA.skills)) {
      lines.push({ t: 'warn',  v: `  [${cat}]` });
      lines.push({ t: 'info',  v: `    ${list.join(' · ')}` });
    }
    return lines;
  },

  projects() {
    const lines = [{ t: 'title', v: '// projects/' }];
    DATA.projects.forEach((p, i) => {
      lines.push({ t: 'ok',   v: `  ${String(i+1).padStart(2,'0')}. ${p.name}` });
      lines.push({ t: 'info', v: `      ${p.desc}` });
      lines.push({ t: 'dim',  v: `      tech: ${p.tech}` });
    });
    return lines;
  },

  contact() {
    const lines = [{ t: 'title', v: '// contacts/' }];
    for (const [k, v] of Object.entries(DATA.contact)) {
      lines.push({ t: 'info', v: `  ${k.padEnd(8)} → ${v}` });
    }
    return lines;
  },

  clear() {
    output.innerHTML = '';
    return [];
  },
};

// ── Renderização ──────────────────────────
function print(lines) {
  lines.forEach(({ t, v }) => {
    const el = document.createElement('div');
    el.className = `line ${t}`;
    el.textContent = v ?? '';
    output.appendChild(el);
  });
  output.scrollTop = output.scrollHeight;
}

function printCmd(cmd) {
  print([{ t: 'cmd', v: `arthur@calebe:~$ ${cmd}` }]);
}

function printBlank() {
  print([{ t: 'blank', v: '' }]);
}

// ── Boot screen ───────────────────────────
function boot() {
  print([
    { t: 'dim',   v: '──────────────────────────────────────────────' },
    { t: 'amber', v: '  arthur@calebe - terminal portfolio v1.1'     },
    { t: 'dim',   v: '──────────────────────────────────────────────' },
    { t: 'info',  v: '  Bem-vindo. Digite "help" para começar.'      },
    { t: 'dim',   v: '──────────────────────────────────────────────' },
  ]);
  printBlank();
}

// ── Input handler ─────────────────────────
input.addEventListener('keydown', (e) => {

  if (e.key === 'Enter') {
    const cmd = input.value.trim().toLowerCase();
    input.value = '';
    if (!cmd) return;

    history.unshift(cmd);
    historyIndex = -1;

    printBlank();
    printCmd(cmd);

    if (COMMANDS[cmd]) {
      const result = COMMANDS[cmd]();
      if (result.length) print(result);
    } else {
      print([{ t: 'err', v: `  comando não encontrado: '${cmd}'. Tente 'help'.` }]);
    }
    printBlank();
  }

  // Navegar histórico com seta ↑ ↓
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIndex < history.length - 1) historyIndex++;
    input.value = history[historyIndex] ?? '';
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (historyIndex > 0) historyIndex--;
    else { historyIndex = -1; input.value = ''; }
    input.value = history[historyIndex] ?? '';
  }
});

// Clicar em qualquer lugar foca o input
document.addEventListener('click', () => input.focus());

// ── Init ──────────────────────────────────
boot();
