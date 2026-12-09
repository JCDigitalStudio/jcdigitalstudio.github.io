// Preencha com o endereço público do estúdio para ativar o botão de contato.
const studioEmail = '';

const contactLink = document.querySelector('#contact-email');
if (studioEmail.trim()) {
  contactLink.href = `mailto:${studioEmail.trim()}`;
  contactLink.hidden = false;
  document.querySelector('#contact-status').hidden = true;
}

const projects = [...document.querySelectorAll('.project')];
const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button')];
const filterStatus = document.querySelector('#filter-status');

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    for (const option of filterButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    let shown = 0;
    for (const project of projects) {
      const matches = category === 'todos' || project.dataset.category === category;
      project.hidden = !matches;
      if (matches) shown += 1;
    }
    filterStatus.textContent = shown === 1 ? '1 projeto exibido.' : `${shown} projetos exibidos.`;
  });
}
filters.hidden = false;

const dialog = document.querySelector('#project-dialog');
const dialogArt = dialog.querySelector('.dialog-art');
const dialogTitle = dialog.querySelector('#dialog-title');
const dialogCategory = dialog.querySelector('#dialog-category');
const dialogDescription = dialog.querySelector('#dialog-description');
const dialogCase = dialog.querySelector('.dialog-case');

if (typeof dialog.showModal === 'function') {
  for (const project of projects) {
    const openButton = project.querySelector('.project-open');
    const description = project.querySelector('.project-description');
    const caseStudy = project.querySelector('.project-case');
    openButton.addEventListener('click', () => {
      const image = project.querySelector('.project-image').cloneNode();
      image.loading = 'eager';
      dialogArt.replaceChildren(image);
      dialogTitle.textContent = project.querySelector('h3').textContent;
      dialogCategory.textContent = project.querySelector('.project-category').textContent;
      dialogDescription.textContent = description.textContent;
      dialogCase.replaceChildren();
      if (caseStudy) dialogCase.append(caseStudy.content.cloneNode(true));
      dialogCase.hidden = !caseStudy;
      dialog.showModal();
    });
    description.hidden = true;
    openButton.hidden = false;
  }
}
