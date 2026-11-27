# Interlock Management – Frontend

Interface web em React para consultar dispositivos Interlock, acompanhar seus IDs e estados e enviar comandos.

## Sobre o projeto

O frontend consome a API REST de dispositivos Interlock e apresenta cada dispositivo em um card. O estado exibido é calculado a partir das portas USB: o dispositivo aparece como **Ligado** somente quando `usb1` e `usb2` são `true`; em qualquer outra combinação, aparece como **Desligado**. Os botões de cada card enviam comandos para ligar, desligar ou localizar o dispositivo.

## Tecnologias

- React
- JavaScript (ES modules)
- Vite
- CSS
- API REST
- Docker e Docker Compose

## Como executar localmente

Requer Node.js 22.12 ou superior. Na pasta do projeto, instale as dependências e inicie o servidor:

```bash
npm ci
npm run dev
```

O Vite disponibilizará a aplicação em `http://localhost:5173`.

## Como executar com Docker

Com Docker e Docker Compose instalados, execute na pasta do projeto:

```bash
docker compose up --build
```

Acesse `http://localhost:5173`. Para encerrar, pressione `Ctrl+C`; para remover os containers, execute `docker compose down`.

## Integração com a API

O frontend consulta `http://143.106.5.45:8000/api/devices/`. Durante o desenvolvimento, o proxy do Vite encaminha as requisições feitas para `/api` ao backend.

A API retorna os dispositivos no campo `results`. A aplicação cria um card para cada item, exibindo seu ID e o estado calculado a partir de `usb1` e `usb2`.

Os botões **Ligar** e **Desligar** enviam requisições `POST` para `/api/devices/{id}/on/` e `/api/devices/{id}/off/`, respectivamente. Após esses comandos, a lista é consultada novamente para atualizar o estado exibido. O botão **Find** envia um `POST` para `/api/devices/{id}/find/`; após 10 segundos do clique, envia outro `POST` para restaurar o estado anterior (`on` ou `off`, conforme `usb1` e `usb2`) e atualiza a lista.

## Estrutura do projeto

```text
src/
├── components/
│   ├── DeviceCard.jsx
│   └── DeviceList.jsx
├── services/
│   └── deviceService.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
index.html
vite.config.js
DockerFile
docker-compose.yml
.dockerignore
```

## Licença

Não há um arquivo de licença definido neste repositório.
