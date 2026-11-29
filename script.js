const career = [
  {period:'2024 — PRESENT', role:'Assistant Manager – Technology', org:'Synechron · HSBC', title:'Leading modernization<br>with AI at the core.', description:'Guiding a flagship modernization of HSBC’s Branch & Staff Channel platform into cloud-native Spring Boot services. Bringing structured prompt engineering into the SDLC—from legacy discovery to test generation and code review.', impactLabel:'DELIVERY ACCELERATION', impact:'~35–40%', focus:'Modernization · AI SDLC', tags:['Java','Spring Boot','REST APIs','Prompt Engineering','JUnit']},
  {period:'2021 — 2024', role:'Senior Java API Developer', org:'Synechron · HSBC', title:'Keeping global banking<br>journeys dependable.', description:'Built Move Money, payments, account and Open Banking APIs, then led production stability across four global regions. Partnered with platform and security teams to ship cloud-native services with zero-downtime operations.', impactLabel:'REGIONS SUPPORTED', impact:'4 global regions', focus:'Payments · SRE · Cloud', tags:['Java','Kubernetes','OAuth2','Splunk','AppDynamics']},
  {period:'2016 — 2021', role:'API Developer', org:'Synechron · HSBC', title:'Opening banking<br>through better APIs.', description:'Delivered contract-first REST APIs for retail banking and UK Open Banking journeys. Connected legacy core systems to modern digital channels, contributing to secure payment initiation and account information services.', impactLabel:'RECOGNITION', impact:'Surpass Award · 2018', focus:'Open Banking · Integration', tags:['MuleSoft','RAML','Spring Boot','DataWeave','JUnit']},
  {period:'2013 — 2016', role:'IT Assistant & Project SPOC', org:'Tamil Nadu Police Department', title:'Modernizing public-sector<br>information systems.', description:'Led improvements to statewide officer and HR systems, moving legacy personnel records into Oracle. Coordinated directly with senior stakeholders and mentored two developer trainees through delivery.', impactLabel:'TEAM MENTORSHIP', impact:'2 developers', focus:'Oracle · Security · Migration', tags:['Java EE','Oracle','SQL','Struts','Project SPOC']},
  {period:'2010 — 2011', role:'Associate Software Engineer', org:'TREAADS Solutions · ICICI Bank', title:'Starting with software<br>that made a difference.', description:'Built online recruitment and reporting tools for ICICI Bank, replacing manual application workflows with a customer-facing digital platform and helping increase candidate application volume by more than 50%.', impactLabel:'APPLICATION VOLUME', impact:'50%+ increase', focus:'Web · Reporting · Delivery', tags:['JSP','JavaScript','HTML','CSS','Apache Tomcat']}
];

const stopButtons = [...document.querySelectorAll('.timeline-stop')];
const timelineCard = document.querySelector('.timeline-card');
function showCareer(index) {
  const item = career[index];
  if (!item || !timelineCard) return;
  stopButtons.forEach((button, i) => {
    const active = i === index;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  timelineCard.innerHTML = `<div class="timeline-card-top"><span class="card-index">CHAPTER ${String(index + 1).padStart(2, '0')}</span><span class="card-period">${item.period}</span></div><h3>${item.title}</h3><p class="timeline-company-name">${item.role} <span>/</span> ${item.org}</p><p class="timeline-description">${item.description}</p><div class="impact-row"><div><span class="impact-label">${item.impactLabel}</span><b>${item.impact}</b></div><div><span class="impact-label">FOCUS</span><b>${item.focus}</b></div></div><div class="stack-tags">${item.tags.map(tag => `<span>${tag}</span>`).join('')}</div><div class="timeline-card-footer"><span>IMPACT THROUGH CLARITY</span><span class="card-arrows"><button data-direction="prev" aria-label="Previous career chapter">←</button><button data-direction="next" aria-label="Next career chapter">→</button></span></div>`;
  timelineCard.style.animation = 'none';
  requestAnimationFrame(() => { timelineCard.style.animation = ''; });
}
stopButtons.forEach((button, index) => button.addEventListener('click', () => showCareer(index)));
document.querySelector('.timeline-card')?.addEventListener('click', event => {
  const direction = event.target.closest('[data-direction]')?.dataset.direction;
  if (!direction) return;
  const current = stopButtons.findIndex(button => button.classList.contains('active'));
  const next = direction === 'next' ? Math.min(career.length - 1, current + 1) : Math.max(0, current - 1);
  showCareer(next);
});
stopButtons.forEach((button, index) => button.addEventListener('keydown', event => {
  if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return;
  event.preventDefault();
  const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1;
  const next = (index + direction + career.length) % career.length;
  showCareer(next);
  stopButtons[next].focus();
}));

document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === button));
  const filter = button.dataset.filter;
  document.querySelectorAll('.skill-card').forEach(card => {
    const categories = card.dataset.category.split(' ');
    card.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
  });
}));

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('open', !expanded);
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const progress = document.querySelector('.scroll-progress i');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = `${scrollable > 0 ? window.scrollY / scrollable * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, {passive:true});
updateProgress();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), {threshold:.12});
  document.querySelectorAll('.intro-section,.journey-section,.expertise-section,.recognition-section,.contact-section,.skill-card,.recognition-card').forEach(el => el.classList.add('reveal'));
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

document.getElementById('year').textContent = new Date().getFullYear();
window.addEventListener('load', () => {
  const qr = document.getElementById('linkedin-qr');
  if (qr && window.QRCode) {
    qr.innerHTML = '';
    new QRCode(qr, {text:'https://linkedin.com/in/theerthana612', width:65, height:65, colorDark:'#102016', colorLight:'#ffffff', correctLevel:QRCode.CorrectLevel.H});
  }
});
