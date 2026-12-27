const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-sector]').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.sector !== filter;
    });
  });
});

const recipient = window.ALLGLOB_CONTACT.email;
document.querySelectorAll('a[data-contact-email]').forEach(a => {
  a.href = 'mailto:' + recipient; a.textContent = recipient;
});
const params = new URLSearchParams(location.search);
const choices = {etude:'Étude de marché', export:'Stratégie export', b2b:'Développement B2B', sourcing:'Sourcing', mission:'Mission commerciale', formation:'Formation & conseil', programme:'Programme économique'};
const choice = choices[params.get('service') || params.get('besoin')];
if (choice && document.querySelector('#service')) document.querySelector('#service').value = choice;
document.querySelectorAll('[data-demo-form]').forEach(form => {
  const button = form.querySelector('button[type=submit]');
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = 'Envoi en cours…';
    const data = new FormData(form);
    data.set('subject', 'ALLGLOB | ' + form.dataset.source + ' | ' + (data.get('besoin') || data.get('service') || 'Demande'));
    try {
      const response = await fetch(form.action, {method:'POST', headers:{Accept:'application/json'}, body:data});
      if (!response.ok || (await response.json()).ok !== true) throw Error();
      status.textContent = 'Merci, votre demande a bien été envoyée.';
      form.reset();
    } catch {
      status.textContent = 'Envoi non confirmé. Vos informations sont conservées dans le formulaire. Veuillez réessayer ou nous écrire à ' + recipient + '.';
    } finally { button.disabled = false; }
  });
});

document.querySelectorAll('[data-year]').forEach(item => item.textContent = new Date().getFullYear());
