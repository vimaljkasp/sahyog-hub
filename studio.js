const projects = Array.from(document.querySelectorAll('.work-grid > a'));
const feature = document.querySelector('#feature');
const switcher = document.querySelector('.switcher');
const choices = Array.from(switcher.children);
const examples = [projects[1], projects[0], ...projects.slice(2)];
choices.forEach((button, index) => {
  button.addEventListener('click', () => {
    const project = examples[index];
    const image = project.querySelector('img');
    feature.href = project.href;
    feature.querySelector('.address span').textContent = new URL(project.href).hostname;
    const preview = feature.querySelector('img');
    preview.src = image.src;
    preview.alt = image.alt;
    choices.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    if (preview.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320});
    }
  });
});
switcher.hidden = false;
projects.forEach(project => {
  const group = document.createElement('div');
  group.style.minWidth = '0';
  project.before(group);
  project.style.display = 'block';
  group.append(project);
  const link = document.createElement('a');
  link.className = 'similar';
  link.textContent = 'Ask for a similar website ↗';
  link.target = '_blank';
  link.rel = 'noopener';
  link.href = 'https://wa.me/919566812835?text=' + encodeURIComponent('Hi Sahyog Hub, I would like a quote for a website like ' + project.querySelector('h3').textContent + ' (' + project.href + ').');
  group.append(link);
});
