# Banco API Performance

Projeto para organizar e executar **testes de performance de APIs bancárias** usando **JavaScript** e **Grafana k6**. A aplicação a ser testada é configurada pela variável obrigatória `BASE_URL`.

> **Estado do repositório:** na consulta pública ao [banco-api-performance](https://github.com/claudioveiga/banco-api-performance), apenas `README.md` estava visível na raiz. Os diretórios de testes abaixo são uma **estrutura sugerida**, não uma descrição de arquivos já encontrados. Atualize esta seção quando publicar os scripts.

## Introdução

O objetivo do projeto é permitir a avaliação de desempenho, estabilidade e comportamento de endpoints de uma API bancária sob diferentes níveis de acesso. Os scripts k6 podem verificar tempos de resposta, erros e outras métricas coletadas durante a execução.

A URL do ambiente de teste não deve ser fixada no código. Passe `BASE_URL` a cada execução para selecionar a API de destino.

## Tecnologias utilizadas

- **JavaScript:** linguagem de implementação dos scripts de teste.
- **Grafana k6:** execução dos cenários de carga e coleta de métricas.
- **k6 Web Dashboard:** acompanhamento em tempo real e geração de relatórios HTML.
- **Git/GitHub:** versionamento e hospedagem do projeto.

## Estrutura do repositório

**Estrutura atualmente identificada:**

```text
banco-api-performance/
└── README.md
```

**Organização sugerida para os futuros scripts** (nomes ilustrativos):

```text
banco-api-performance/
├── config/                   # Configurações reaproveitáveis
├── fixtures/                 # Dados de entrada e payloads JSON
├── helpers/                  # Funções auxiliares para chamadas à API
├── tests/                    # Scripts de teste de performance
│   ├── login.test.js         # Exemplo: autenticação
│   └── transferencias.test.js # Exemplo: transferências
├── utils/                    # Utilitários genéricos
├── reports/                  # Saída local dos relatórios (opcional)
├── .gitignore                # Arquivos não versionados (opcional)
└── README.md                 # Documentação do projeto
```

## Objetivo de cada grupo de arquivos

| Grupo sugerido | Objetivo |
| --- | --- |
| `tests/` | Concentrar os cenários de performance por funcionalidade da API. |
| `config/` | Definir e reutilizar parâmetros e opções dos testes. |
| `fixtures/` | Manter payloads e dados necessários às requisições. |
| `helpers/` | Encapsular operações compartilhadas, como autenticação. |
| `utils/` | Reunir funções utilitárias independentes dos cenários. |
| `reports/` | Armazenar arquivos HTML gerados após os testes. |
| `README.md` | Documentar finalidade, instalação e utilização. |

> Esta tabela descreve responsabilidades **propostas**. Ajuste nomes e objetivos de acordo com os arquivos que forem efetivamente adicionados.

## Instalação

### 1. Clonar o projeto

```bash
git clone https://github.com/claudioveiga/banco-api-performance.git
cd banco-api-performance
```

### 2. Instalar o k6

Consulte as [instruções oficiais de instalação](https://grafana.com/docs/k6/latest/set-up/install-k6/). Exemplos:

**Windows (winget)**

```powershell
winget install k6 --source winget
```

**macOS (Homebrew)**

```bash
brew install k6
```

**Ubuntu/Debian:** configure o repositório oficial segundo a documentação e instale:

```bash
sudo apt-get update
sudo apt-get install k6
```

Verifique a instalação:

```bash
k6 version
```

> Não há necessidade de `npm install` para executar scripts k6 comuns sem dependências adicionais. Se o projeto passar a ter um `package.json` ou processo de build, documente essa etapa aqui.

## Execução do projeto

> **Antes de executar:** publique ou identifique o script desejado. Os exemplos usam `tests/login.test.js`, um caminho **ilustrativo** e ainda não confirmado no repositório. Substitua `http://localhost:3000` pela URL de um ambiente autorizado a receber carga.

### 1. Executar passando a variável `BASE_URL`

O parâmetro `-e` disponibiliza a variável ao script como `__ENV.BASE_URL`, que pode ser obtida pelo `BASE_URL` do comando ou pelo `config/config.local.json` (que virá do direcionamento do arquivo `utils/variaveis.js`), que trará o `BASE_URL` default:

```bash
k6 run tests/login.test.js -e BASE_URL=http://localhost:3000
```

Exemplo de leitura dentro de um script JavaScript:

```javascript
const baseUrl = __ENV.BASE_URL;
if (!baseUrl) {
  throw new Error('Informe BASE_URL ao executar o teste.');
}
```

### 2. Acompanhar o dashboard em tempo real

**Linux/macOS (Bash):**

```bash
K6_WEB_DASHBOARD=true k6 run -e BASE_URL=http://localhost:3000 tests/login.test.js
```

**Windows (PowerShell):**

```powershell
$env:K6_WEB_DASHBOARD = 'true'
k6 run -e BASE_URL=http://localhost:3000 tests/login.test.js
```

Com o teste em execução, abra [o dashboard local do k6](http://127.0.0.1:5665). A porta padrão é `5665`.

### 3. Acompanhar em tempo real e exportar o relatório HTML

**Linux/macOS (Bash):**

```bash
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=html-report.html k6 run -e BASE_URL=http://localhost:3000 tests/login.test.js
```

**Windows (PowerShell):**

```powershell
K6_WEB_DASHBOARD = 'true'
K6_WEB_DASHBOARD_EXPORT = 'html-report.html'
k6 run -e BASE_URL=http://localhost:3000 tests/login.test.js
```

- `BASE_URL`: define o endereço da API utilizado pelo script.
- `K6_WEB_DASHBOARD=true`: habilita visualização dos resultados durante a execução.
- `K6_WEB_DASHBOARD_EXPORT=html-report.html`: exporta automaticamente um relatório HTML quando o teste termina.

Para salvar em uma pasta `reports/`, crie-a previamente e ajuste o nome para `reports/html-report.html`. Considere ignorar relatórios gerados no `.gitignore`.

> **Importante:** `-e BASE_URL=...` fornece uma variável ao JavaScript; as variáveis iniciadas por `K6_` configuram o próprio k6. O relatório HTML é gerado ao final do teste, enquanto o dashboard pode ser acompanhado durante a execução.

### Documentação oficial

- [Instalação do Grafana k6](https://grafana.com/docs/k6/latest/set-up/install-k6/)
- [Variáveis de ambiente](https://grafana.com/docs/k6/latest/using-k6/environment-variables/)
- [Web Dashboard e exportação HTML](https://grafana.com/docs/k6/latest/results-output/web-dashboard/)
