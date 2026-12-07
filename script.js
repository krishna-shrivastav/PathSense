const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const stageInfo = {
  1: { icon: '◉', title: 'Power on the system', text: 'The PathSense system is switched on and prepares to initialize its connected modules.' },
  2: { icon: '⌘', title: 'Initialize connected modules', text: 'The system initializes the sensing, GPS, GSM, SOS and user-alert components so they are ready for operation.' },
  3: { icon: '⌁', title: 'Scan the surroundings', text: 'PathSense continuously monitors the nearby environment, checking for potential obstacles and changes in the ground surface.' },
  4: { icon: '◎', title: 'Detect nearby obstacles', text: 'Ultrasonic waves reflect from nearby objects. The received signal is used to calculate distance and identify a potential obstacle.' },
  5: { icon: '⌇', title: 'Check the ground surface', text: 'A downward-facing sensor scans the ground for uneven surfaces, potholes, holes and drains. Detected variation is processed by the controller.' },
  6: { icon: '◇', title: 'Evaluate the hazard', text: 'The system checks whether the detected obstacle or surface variation is within the configured safety range.' },
  7: { icon: '◖', title: 'Alert the user', text: 'When a hazard is detected, vibration and audio/buzzer alerts notify the user. The user can respond and continue moving with greater awareness.' }
};
const tabs = [...document.querySelectorAll('.step-tab')];
const nodes = [...document.querySelectorAll('.flow-node')];
function activateStage(stage) {
  const info = stageInfo[stage]; if (!info) return;
  tabs.forEach(tab => { const active = Number(tab.dataset.step) === stage; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
  nodes.forEach(node => node.classList.toggle('active', Number(node.dataset.step) === stage));
  document.getElementById('detailIcon').textContent = info.icon;
  document.getElementById('detailCount').textContent = `STAGE ${String(stage).padStart(2,'0')} / 07`;
  document.getElementById('detailTitle').textContent = info.title;
  document.getElementById('detailText').textContent = info.text;
}
tabs.forEach(tab => tab.addEventListener('click', () => activateStage(Number(tab.dataset.step))));
let autoStage = 1;
let autoTimer = setInterval(() => {
  if (document.hidden) return;
  autoStage = autoStage % 7 + 1;
  activateStage(autoStage);
}, 5200);
tabs.forEach(tab => tab.addEventListener('click', () => { clearInterval(autoTimer); autoStage = Number(tab.dataset.step); autoTimer = setInterval(() => { if (document.hidden) return; autoStage = autoStage % 7 + 1; activateStage(autoStage); }, 5200); }));
document.getElementById('year').textContent = new Date().getFullYear();
