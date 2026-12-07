export default defineNuxtPlugin(() => {
  if (window.location.hostname !== 'www.ariselab.kr') return

  const analytics = window as Window & {
    va?: (...args: unknown[]) => void
    vaq?: unknown[][]
  }
  analytics.va ||= (...args) => (analytics.vaq ||= []).push(args)

  const script = document.createElement('script')
  script.src = '/_vercel/insights/script.js'
  script.defer = true
  document.head.appendChild(script)
})
