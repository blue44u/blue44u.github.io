const root = document.documentElement
const language = document.querySelector('#lang')
const langNodes = [...document.querySelectorAll('[data-en], [data-alt], [data-label]')].map(node => {
  const attr = node.hasAttribute('data-alt') ? 'alt' : node.hasAttribute('data-label') ? 'aria-label' : ''
  return { node, attr, zh: attr ? node.getAttribute(attr) : node.textContent,
    en: node.dataset.en || node.dataset.alt || node.dataset.label }
})

function showLanguage(en) {
  root.lang = en ? 'en' : 'zh-Hans'
  language.setAttribute('aria-label', en ? '切换至中文' : 'Switch to English')
  document.title = en ? 'Han Sun · 孙涵' : '孙涵 · Han Sun'
  for (const item of langNodes) {
    const text = en ? item.en : item.zh
    if (item.attr) item.node.setAttribute(item.attr, text)
    else item.node.textContent = text
  }
}

const url = new URL(location.href)
showLanguage(url.searchParams.get('lang') === 'en')
language.addEventListener('click', () => {
  const en = root.lang !== 'en'
  showLanguage(en)
  const next = new URL(location.href)
  if (en) next.searchParams.set('lang', 'en')
  else next.searchParams.delete('lang')
  if (next.protocol.startsWith('http')) history.replaceState(null, '', next)
})

const buttons = document.querySelectorAll('[data-view]')
const views = document.querySelectorAll('.views img')
buttons.forEach((button, index) => button.addEventListener('click', () => {
  buttons.forEach((tab, i) => {
    tab.setAttribute('aria-pressed', String(index === i))
    views[i].setAttribute('aria-hidden', String(index !== i))
  })
  document.querySelector('.coords').textContent = index === 0 ? '31.3° N  120.6° E' : '90.0° N'
}))
root.classList.add('js')
