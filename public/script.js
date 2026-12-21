// Links do WhatsApp: mensagem diferente por botão (o atributo data-wa identifica a origem do clique)
const NUM='5562996464210', P='Olá! Vim pelo site da MF Soluções Digitais';
const BASE=P+' e quero saber como automatizar e atrair mais clientes para a minha empresa.';
const MSG={
  header:P+' e quero falar com um especialista.',
  hero:BASE+' Gostaria de solicitar o diagnóstico gratuito.',
  cta:P+' e cheguei pelo final da página. Quero um plano sob medida para a minha operação.',
  float:P+' e tenho uma dúvida. Podem me ajudar?',
  footer:P+' e gostaria de mais informações.'
};
document.querySelectorAll('[data-wa]').forEach(a=>{
  a.href='https://wa.me/'+NUM+'?text='+encodeURIComponent(MSG[a.dataset.wa]||BASE);
});
// Animação suave de entrada ao rolar
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Ícones Lucide
if(window.lucide) lucide.createIcons();
