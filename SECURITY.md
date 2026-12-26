# Segurança do Pulso Roxo

O site é estático e o simulador calcula preços ilustrativos no navegador. Se forem introduzidos pedidos reais, valide produtos e valores no servidor. Reavalie a privacidade antes de incluir dados pessoais ou serviços externos.

## Código e publicação

- Construa elementos com as APIs do DOM e trate nomes, preços e descrições como texto. Mantenha os caminhos de imagens em uma lista local controlada.
- O Vite insere a CSP via meta no build, após o charset e antes dos recursos. O servidor de desenvolvimento mantém o HMR sem essa política. Preserve a base `/pulso-roxo/`.
- A CSP restringe scripts e estilos à origem local. Imagens, fontes e conexões herdam `default-src 'self'`. Objetos, frames internos, workers, alteração da base e submissão de formulários estão bloqueados. Mantenha estilos fixos no CSS e verifique animações que alteram propriedades via CSSOM. Revise novos recursos incorporados como URLs de dados antes de mudar a política.
- Tudo em `public/` pode chegar a `dist/`. Revise também SVGs, imagens originais, metadados e mapas de código. Não coloque segredos no frontend, em variáveis `VITE_*` ou nos artefatos. O arquivo de exclusões do Git não protege o build.
- O job de build lê o código e a configuração do Pages, executa `npm ci` e envia apenas `dist/`. O job de deploy depende do build e concentra as permissões de publicação e OIDC no ambiente `github-pages`. Revise alterações no workflow e nos artefatos antes de autorizar a publicação.

## Atualização e validação

1. Trabalhe em branch separada. Registre as versões de Node e npm. Revise os avisos de segurança e execute `npm.cmd audit`. Investigue eventuais falhas de consulta.
2. Em atualização autorizada, revise versões diretas e transitivas, scripts de instalação, origens e integridade. Confira juntos os diffs de `package.json` e `package-lock.json`. Evite correções automáticas sem revisão.
3. Confira as tags nos repositórios oficiais das Actions e mantenha os SHAs completos. Revise permissões e requisitos de runtime a cada atualização.
4. Em ambiente limpo autorizado, use `npm.cmd ci`. Execute `npm.cmd run build` e repita o diagnóstico. Confira a posição da meta CSP, os caminhos e o inventário de `dist/`.
5. Compare `npm.cmd run dev` e `npm.cmd run preview` em loopback, em telas grandes e pequenas. Verifique console, rede, CSP, fontes, imagens, menu, animações, redução de movimento, receitas, adicionais e limpeza. Não exponha esses servidores em produção.

## Controles administrativos pendentes

- Validar proteção da main, revisão do workflow, restrições de branches no ambiente github-pages inclusive para execução manual, aprovadores, permissões padrão e alertas de segredos e dependências. Avaliar versões fixas de Node e Ubuntu com calendário de atualização.
- Confirmar HTTPS e cabeçalhos da resposta publicada. A meta não oferece `frame-ancestors`, política Report-Only ou cabeçalhos HTTP. Se a infraestrutura permitir, configurar proteção contra enquadramento via `frame-ancestors 'none'` no cabeçalho CSP, `X-Content-Type-Options: nosniff`, Referrer-Policy e Permissions-Policy. Avaliar HSTS após validar HTTPS e o domínio.
- A origem pode ser compartilhada com outros projetos do Pages. A expressão `'self'` abrange toda a origem. Avaliar domínio exclusivo quando necessário.
- Se houver suspeita de exposição, comunicar em canal privado ao responsável, revogar e substituir credenciais afetadas e revisar histórico, logs e artefatos. Não publicar valores sensíveis em issues.
