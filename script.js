const sections = [
  {
    "title": "A noite da virada",
    "label": "Réveillon · 31 de dezembro",
    "intro": "Já alinhamos duas bandas de samba, venda antecipada de mesas e encerramento às 3h. Complete os detalhes e sinalize qualquer mudança.",
    "fields": [
      [
        "nome",
        "Nome do evento",
        "text",
        "Se ainda não houver, podemos sugerir opções."
      ],
      [
        "bandas",
        "Quais serão as duas bandas?",
        "textarea",
        "Informe o nome de cada banda."
      ],
      [
        "instagramBandas",
        "Instagram das bandas",
        "textarea",
        "Informe o @ ou link do perfil de cada banda."
      ],
      [
        "materiaisBandas",
        "Vocês têm materiais das bandas para divulgação?",
        "textarea",
        "Fotos oficiais, vídeos, logo ou release. Diga o que já têm de cada banda e o que ainda precisam solicitar."
      ],
      [
        "abertura",
        "Qual será o horário de abertura do evento?",
        "text",
        "Horário em que o público poderá entrar. O encerramento previsto é às 3h de 01/01."
      ],
      [
        "horariosBandas",
        "Qual será o horário de apresentação de cada banda?",
        "textarea",
        "Informe nome da banda, início e término previsto de cada apresentação."
      ],
      [
        "mesas",
        "Opções de mesas e valores",
        "textarea",
        "Informe quantidade de pessoas por mesa, preço e eventuais lotes."
      ],
      [
        "vagas",
        "Quantas mesas ou vagas ainda estão disponíveis?",
        "text",
        "Considere apenas o estoque que podemos divulgar para o Maria da Villa."
      ],
      [
        "incluso",
        "O que está incluído na compra?",
        "textarea",
        "Foi mencionada 1 garrafa de Prosecco por mesa. Confirme as condições e se comidas e outras bebidas são pagas à parte."
      ],
      [
        "regras",
        "Regras e detalhes importantes",
        "textarea",
        "Crianças, cancelamento, cardápio reduzido, lugares e uso do espaço compartilhado."
      ]
    ]
  },
  {
    "title": "O primeiro encontro do ano",
    "label": "Primeiro Pôr do Sol · 01 de janeiro",
    "intro": "A proposta é uma roda de samba no fim da tarde. Precisamos fechar como será a experiência e a entrada.",
    "fields": [
      [
        "atracao",
        "Qual será a atração?",
        "text",
        "Informe o nome da atração."
      ],
      [
        "instagramSol",
        "Instagram da atração",
        "text",
        "Informe o @ ou link do perfil."
      ],
      [
        "materiaisSol",
        "Vocês têm materiais da atração para divulgação?",
        "textarea",
        "Fotos oficiais, vídeos, logo ou release. Diga o que já está disponível."
      ],
      [
        "aberturaSol",
        "Horário de abertura e encerramento do evento",
        "text",
        "Quando o público poderá entrar e até que horas vai o evento?"
      ],
      [
        "showSol",
        "Horário da apresentação",
        "text",
        "Início e término previsto da roda de samba."
      ],
      [
        "entrada",
        "Como será a entrada?",
        "select",
        [
          "A definir",
          "Entrada gratuita",
          "Ingresso individual",
          "Venda de mesas",
          "Reserva com consumação"
        ]
      ],
      [
        "condicoesSol",
        "Valores, capacidade e condições",
        "textarea",
        "Detalhe o que está incluído e como funcionam as reservas. Se for gratuito, informe se precisa reservar."
      ]
    ]
  },
  {
    "title": "Tudo pronto para atender",
    "label": "Atendimento",
    "intro": "Vamos confirmar as informações de atendimento e funcionamento que precisam estar certas na divulgação.",
    "fields": [
      [
        "whatsapp",
        "WhatsApp que receberá os interessados",
        "tel",
        "Número com DDD para reservas dos eventos."
      ],
      [
        "atendimento",
        "Horários de atendimento e forma de pagamento",
        "textarea",
        "Como a reserva é confirmada? Pix, sinal, pagamento integral ou link?"
      ],
      [
        "lista",
        "Existe uma lista de clientes dos eventos anteriores?",
        "select",
        [
          "Vou verificar",
          "Sim, temos uma lista",
          "Não temos"
        ]
      ],
      [
        "natal",
        "Horários de Natal e informações a corrigir",
        "textarea",
        "Alinhado: fechado em 24/12 e aberto em 25/12. Qual o horário do dia 25? Informe também mudanças nos demais detalhes."
      ]
    ]
  },
  {
    "title": "Os próximos passos, juntos",
    "label": "Investimento e divulgação",
    "intro": "Essas respostas orientam a proposta. Nenhum investimento ou contratação é realizado automaticamente por este formulário.",
    "fields": [
      [
        "aumentoVerba",
        "Há possibilidade de aumentar a verba para divulgação dos eventos?",
        "select",
        [
          "Selecione uma opção",
          "Sim",
          "Não",
          "Preciso alinhar"
        ]
      ],
      [
        "valorExtra",
        "Qual valor adicional podemos considerar?",
        "text",
        "Informe o valor extra em reais e o período a que se refere (ex.: total para os eventos ou por mês).",
        {
          "field": "aumentoVerba",
          "value": "Sim"
        }
      ],
      [
        "tetoExtra",
        "Qual teto de aumento vocês poderiam considerar?",
        "text",
        "Estimativa opcional, ainda sujeita a alinhamento. Informe o valor extra e o período, ou deixe a definir.",
        {
          "field": "aumentoVerba",
          "value": "Preciso alinhar"
        }
      ],
      [
        "ugc",
        "Há interesse em parceria com criadores locais?",
        "select",
        [
          "Vamos avaliar sugestões",
          "Sim, com pagamento",
          "Sim, com permuta ou consumo",
          "Sim, combinando pagamento e consumo",
          "Não neste momento"
        ]
      ],
      [
        "parceria",
        "Condições para as parcerias",
        "textarea",
        "Verba disponível, consumo oferecido, perfis desejados e disponibilidade para gravação. A contratação depende de aprovação."
      ],
      [
        "vendas",
        "Como podemos acompanhar as reservas fechadas?",
        "textarea",
        "Ex.: atualização de mesas vendidas e origem dos contatos no grupo, em dias combinados."
      ],
      [
        "observacoes",
        "Mais alguma informação importante?",
        "textarea",
        "Pendências, prazo para responder o que falta ou detalhes que precisam aparecer na divulgação."
      ]
    ]
  }
];

const STORAGE='maria-villa-fim-ano-v1', phone='5514999051272'; let data={},step=0;
try{data=JSON.parse(localStorage.getItem(STORAGE)||'{}');if(!data||typeof data!=='object'||Array.isArray(data))data={};}catch{data={};}
const $=id=>document.getElementById(id), names=['Réveillon','Pôr do Sol','Atendimento','Divulgação','Revisão'];
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(data));}catch{$('status').textContent='O rascunho não pôde ser salvo. Você ainda pode enviar nesta sessão.';}}
function el(tag,text,cls){let n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;}
function visible(field){const condition=field[4];return !condition||data[condition.field]===condition.value;}
function updateConditions(){sections[step]?.fields.forEach(field=>{const wrapper=document.getElementById(field[0]+'-field');if(wrapper)wrapper.hidden=!visible(field);});}
function message(){let lines=['MARIA DA VILLA | INFORMAÇÕES PARA DIVULGAÇÃO','Réveillon 2026/2027 + Primeiro Pôr do Sol de 2027'];sections.forEach(s=>{lines.push('\n*'+s.label+'*');s.fields.filter(visible).forEach(([id,label])=>lines.push(label+': '+((data[id]==='Selecione uma opção'?'':String(data[id]||'').trim())||'A definir')));});return lines.join('\n');}
function render(){
const box=$('content');box.replaceChildren();$('counter').textContent='Etapa '+(step+1)+' de 5';$('bar').style.width=((step+1)*20)+'%';$('steps').replaceChildren();
names.forEach((name,i)=>{let b=el('button',name);b.type='button';if(i===step)b.setAttribute('aria-current','step');b.onclick=()=>go(i);$('steps').append(b);});
$('back').hidden=step===0;$('next').hidden=step===4;
if(step===4){
box.append(el('div','QUASE PRONTO','section-label'),el('h2','Confira antes de enviar.'));
let note=el('div',null,'review');note.append(el('p','O botão abre o WhatsApp da NF, no número (14) 99905-1272, com as respostas prontas. Você ainda precisa tocar em enviar lá.'));box.append(note);
let label=el('label','Mensagem pronta');label.htmlFor='preview';let preview=el('textarea',null,'review-text');preview.id='preview';preview.readOnly=true;preview.value=message();box.append(label,preview);
let a=el('a','Abrir WhatsApp com as respostas','send-link');a.id='send';a.target='_blank';a.rel='noopener noreferrer';a.href='https://wa.me/'+phone+'?text='+encodeURIComponent(message());box.append(a);
let c=el('button','Copiar respostas','secondary copy');c.type='button';c.onclick=async()=>{try{await navigator.clipboard.writeText(message());$('status').textContent='Respostas copiadas. Cole na conversa do WhatsApp.';}catch{preview.focus();preview.select();$('status').textContent=document.execCommand('copy')?'Respostas copiadas.':'Selecione e copie a mensagem acima.';}};
box.append(c,el('p','Se o WhatsApp não carregar o texto completo, copie as respostas e cole na conversa.','hint'));
let plain=el('a','Abrir apenas a conversa');plain.href='https://wa.me/'+phone;plain.target='_blank';plain.rel='noopener noreferrer';box.append(plain);return;
}
const s=sections[step];box.append(el('div',s.label,'section-label'),el('h2',s.title),el('p',s.intro,'lead'));
s.fields.forEach(([id,title,type,hint])=>{
let wrap=el('div',null,'field'),label=el('label',title);wrap.id=id+'-field';label.htmlFor=id;
let input=el(type==='textarea'?'textarea':type==='select'?'select':'input');input.id=id;input.name=id;
if(type==='select'){hint.forEach(v=>{let opt=el('option',v);opt.value=v;input.append(opt);});}else{if(type!=='textarea')input.type=type;input.maxLength=type==='textarea'?1800:300;}
input.value=typeof data[id]==='string'?data[id]:(type==='select'?hint[0]:'');input.addEventListener('input',()=>{data[id]=input.value;save();updateConditions();});
if(type==='select'&&!data[id])data[id]=input.value;wrap.append(label,input);
if(hint&&type!=='select'){let h=el('p',hint,'hint');h.id=id+'-hint';input.setAttribute('aria-describedby',h.id);wrap.append(h);}box.append(wrap);
});updateConditions();}
function go(n){step=n;render();$('content').scrollIntoView({behavior:'instant',block:'start'});let h=document.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true});}
$('next').onclick=()=>go(Math.min(4,step+1));$('back').onclick=()=>go(Math.max(0,step-1));$('brief').onsubmit=e=>e.preventDefault();
$('clear').onclick=()=>{if(confirm('Apagar todas as respostas salvas neste navegador?')){data={};try{localStorage.removeItem(STORAGE);}catch{}go(0);$('status').textContent='Rascunho apagado.';}};render();
