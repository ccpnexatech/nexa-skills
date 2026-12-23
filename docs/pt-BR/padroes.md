# Padrões de desenvolvimento

*[English](../en/standards.md)*

Os padrões que valem nos quatro modelos. Sempre que dá, uma ferramenta cobra a regra, porque regra só escrita se perde.

## Regras

1. **O domínio não conhece o framework.** Regras de negócio rodam em teste sem banco, HTTP ou tela.
2. **Um caso de uso faz uma coisa** e não chama outro caso de uso.
3. **Módulos e features não se importam.** O que dois precisam sobe para `shared`.
4. **A montagem fica em um lugar só:** o provider no Laravel, o module no NestJS, o container no app, a página no Next.js.
5. **O nome é o mesmo em todo lugar.** Se a API diz `appointment`, o app e o site dizem `appointment`. Código em inglês; textos de tela em arquivos de idioma, nunca no componente.
6. **Toda entrada é validada na borda,** inclusive a resposta da API.
7. **Erro esperado tem código estável.** A API devolve `{ "error": { "code", "message" } }` e a tela escolhe o texto pelo código.
8. **Unicidade e saldo são garantidos pelo banco.** Uma checagem no código perde para dois pedidos simultâneos.
9. **Datas são instantes com fuso.** A tela converte para o fuso da pessoa. Dinheiro é inteiro, em centavos.
10. **O mesmo comando roda na sua máquina e no CI.**
11. **Site e app usam a mesma base de design.** Cores, ícones, frases e tempos de animação vêm de `design-system/`, e testes recusam o que foge dela.
12. **A API responde no idioma do cliente.** O código do erro é fixo; a frase segue o `Accept-Language`.

## O que evitar

| Padrão incorreto | O que acontece | Faça assim |
|---|---|---|
| Texto do usuário em `innerHTML` | Quem digita consegue injetar HTML e script | `textContent`, ou o próprio framework |
| `catch {}` vazio | A falha some e ninguém descobre | Trate, avise a pessoa ou registre |
| Chave de API em `localStorage` ou em variável pública | Qualquer script da página lê | Chave só no servidor |
| Login decidido no navegador | Basta mudar um valor para entrar | Sessão validada no servidor |
| CI com `npm ci` sem lockfile no repositório | O pipeline falha sempre | Versione o lockfile |
| Testes que nenhum CI roda | Quebram sem ninguém ver | CI desde o primeiro commit |
| Tela com centenas de linhas | Regra, dados e layout mudam juntos | Container, tela e componentes |
| `any`, `@ts-ignore`, lista de exceções do lint | O erro só muda de lugar | Corrija o tipo ou a causa |
| Duas bibliotecas para a mesma função | Dois caches e dois comportamentos | Termine a migração antes de seguir |
| `dist/` ou `.env` no Git | Conflito em toda mudança, ou vazamento | `.gitignore` e `.env.example` |
| Modelo de IA fixo no código | A aplicação para quando ele é desativado | Variável de ambiente e revisão periódica |

## Commits e revisão

Conventional Commits, uma mudança por commit. O pull request diz o que mudou, por que e como foi verificado. Decisão difícil de desfazer vira um ADR curto.
