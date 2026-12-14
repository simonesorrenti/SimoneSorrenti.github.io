const filters = document.querySelectorAll('.filters button')
for (const filter of filters) {
  filter.onclick = () => {
    for (const other of filters) other.setAttribute('aria-pressed', other === filter)
    for (const project of document.querySelectorAll('.project')) {
      project.hidden = filter.textContent !== 'All' && !project.dataset.filter.split('|').includes(filter.textContent)
    }
  }
}
for (const trigger of document.querySelectorAll('[data-open]')) {
  trigger.onclick = () => document.getElementById(trigger.dataset.open).showModal()
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.onclick = event => {
    if (event.target === dialog) {
      const {left,right,top,bottom} = dialog.getBoundingClientRect()
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close()
    }
  }
}
