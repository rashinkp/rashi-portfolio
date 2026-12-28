export const siteUrl = 'https://portfolio.rashinkp001.workers.dev'

export const routeMetadata = {
  home: {
    title: 'Rashin KP | Software Engineer | Full-Stack',
    description: 'Rashin KP, full-stack software engineer building SaaS products with TypeScript, Node.js, React, MySQL, and AI integrations.',
    url: `${siteUrl}/`,
    robots: 'index, follow',
  },
  notFound: {
    title: 'Page not found | Rashin KP',
    description: 'This page wandered off. Head back to Rashin’s portfolio.',
    url: `${siteUrl}/404`,
    robots: 'noindex, follow',
  },
  chat: {
    title: 'Ask Rashin | Portfolio',
    description: 'Ask Rashin’s AI portfolio assistant about his work, projects, skills, and engineering experience.',
    url: `${siteUrl}/chat`,
    robots: 'noindex, follow',
  },
} as const

// History API navigation must update metadata too, including returning from a
// direct /chat visit. The static HTML still supplies these tags before JS runs.
export function updateRouteMetadata(isChatPage: boolean, isNotFound = false) {
  const metadata = isNotFound ? routeMetadata.notFound : isChatPage ? routeMetadata.chat : routeMetadata.home
  document.title = metadata.title
  const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
    if (!element) {
      element = document.createElement('meta')
      element.setAttribute(attribute, key)
      document.head.append(element)
    }
    element.content = content
  }
  setMeta('name', 'description', metadata.description)
  setMeta('name', 'robots', metadata.robots)
  setMeta('property', 'og:title', metadata.title)
  setMeta('property', 'og:description', metadata.description)
  setMeta('property', 'og:url', metadata.url)
  setMeta('name', 'twitter:title', metadata.title)
  setMeta('name', 'twitter:description', metadata.description)
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical) canonical.href = metadata.url
}
