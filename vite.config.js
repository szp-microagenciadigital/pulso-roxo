const policy = [
  "default-src 'self'",
  "script-src 'self'",
  "script-src-attr 'none'",
  "style-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-src 'none'",
  "worker-src 'none'",
].join('; ')

export default {
  base: '/pulso-roxo/',
  plugins: [{
    name: 'production-csp',
    apply: 'build',
    transformIndexHtml(html) {
      const charset = '<meta charset="UTF-8">'
      if (!html.includes(charset)) throw new Error('Meta charset ausente antes da CSP')
      return html.replace(charset, `${charset}\n<meta http-equiv="Content-Security-Policy" content="${policy}">`)
    },
  }],
}
