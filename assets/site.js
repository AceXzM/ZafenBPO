const header = document.querySelector('[data-header]')
const toggle = header.querySelector('.menu-toggle')
const menu = document.getElementById(toggle.getAttribute('aria-controls'))
const desktop = matchMedia('(min-width: 64rem)')

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'))
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false)
})
desktop.addEventListener('change', () => setMenu(false))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    toggle.focus()
  }
})
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) setMenu(false)
})

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 20)
}

updateHeader()
window.addEventListener('scroll', updateHeader, { passive: true })

const year = document.querySelector('[data-year]')
year.textContent = new Date().getFullYear()

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('animate-in')
      observer.unobserve(entry.target)
    }
  }, { threshold: .12 })

  document.querySelectorAll('.section-heading, .card, .partner, .value, .cta').forEach((element) => {
    if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element)
  })
}

const form = document.querySelector('[data-whatsapp-form]')

if (form) {
  const status = form.querySelector('.form-status')
  const link = form.querySelector('[data-form-link]')
  const labels = {
    name: 'Nome', email: 'E-mail', phone: 'Telefone / WhatsApp', company: 'Empresa', message: 'Mensagem',
  }
  form.hidden = false

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const fields = [...new FormData(form)]
      .map(([key, value]) => [labels[key], value.trim()])
      .filter(([label, value]) => label && value)
      .map(([label, value]) => `${label}: ${value}`)
    const draft = ['Olá, Zafen! Gostaria de entrar em contato.', '', ...fields].join('\n')
    const url = new URL(form.dataset.whatsappUrl)
    url.searchParams.set('text', draft)
    link.href = url.href
    status.hidden = false
    link.focus()
  })

  form.addEventListener('input', () => {
    status.hidden = true
    link.removeAttribute('href')
  })
}
