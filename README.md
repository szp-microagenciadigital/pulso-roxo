# PULSO ROXO

Projeto de portfólio para uma marca brasileira fictícia de açaí. O visitante pode explorar três receitas ou combinar seis adicionais em um bowl de 400 ml. A composição visual e o preço acompanham a seleção em tempo real.

Os preços são ilustrativos. O site não recebe pedidos, processa pagamentos nem solicita dados pessoais. A página mantém a diretiva `noindex`.

## Tecnologias

- HTML5, CSS responsivo e JavaScript em módulos.
- Vite para desenvolvimento e compilação estática.
- GSAP e ScrollTrigger para animações com suporte a `prefers-reduced-motion`.
- Imagens e fontes locais. O configurador usa recortes CSS de um sprite compartilhado.

## Desenvolvimento local

Com Node.js LTS e npm instalados, execute na raiz do projeto

```sh
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite com o caminho `/pulso-roxo/`. No PowerShell, use `npm.cmd` se a execução de scripts estiver restrita.

## Verificação da versão de produção

```sh
npm run build
npm run preview
```

O Vite gera `dist/`. Confira as imagens do cardápio, os links internos e a atualização do bowl ao selecionar e remover ingredientes. O botão de limpeza deve restaurar o valor de R$ 16,00.

## Publicação no GitHub Pages

O projeto segue o [guia oficial do Vite para GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages). A base configurada em `vite.config.js` corresponde ao repositório `pulso-roxo`.

1. Quando a publicação for autorizada, use um repositório público chamado `pulso-roxo` com a branch principal `main`.
2. Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**.
3. O fluxo `.github/workflows/deploy.yml` roda a cada envio para `main` e também pode ser iniciado em **Actions → Run workflow**.

O fluxo instala as versões de `package-lock.json`, compila o site e publica apenas `dist/`. Mantenha o arquivo de lock no repositório e deixe os arquivos gerados fora do controle de versão.

O endereço previsto é `https://<usuario>.github.io/pulso-roxo/`. Se o nome do repositório mudar, ajuste a propriedade `base` antes da próxima compilação.
