# myungjinki.github.io

myungjinki의 웹 프로젝트를 한곳에서 찾아볼 수 있는 GitHub Pages 개인 사이트입니다. React와 TypeScript로 만들었고, `gh-pages` 브랜치로 배포합니다. 주소는 <https://myungjinki.com/>입니다.

지금 상태는 [docs/common/state.md](docs/common/state.md)에 있습니다. 할 일은 이 저장소의 GitHub Issues에 있어요.

## 시작하기

필요한 도구는 Node.js 18 이상과 npm입니다. 배포하려면 이 저장소에 푸시할 권한도 있어야 해요.

1. 저장소를 받고 폴더로 이동합니다.

   ```bash
   git clone git@github.com:myungjinki/myungjinki.github.io.git
   ```

   ```bash
   cd myungjinki.github.io
   ```

2. 의존성을 설치합니다.

   ```bash
   npm install
   ```

3. 개발 서버를 띄웁니다. <http://localhost:3000>에 프로젝트 목록이 있는 첫 화면이 열리면 정상입니다.

   ```bash
   npm start
   ```

## 사용법

가장 자주 하는 일은 첫 화면의 프로젝트 목록에 프로젝트를 더하는 것입니다.

1. [src/routes/Home.tsx](src/routes/Home.tsx)의 `Project` 안에 새 프로젝트 링크를 더합니다.

   ```tsx
   <a href="https://myungjinki.com/my-project/">
     3. My Project
   </a>
   ```

2. `npm start`로 개발 서버를 띄웁니다. <http://localhost:3000> 목록에 `3. My Project` 링크가 보이고, 클릭하면 그 주소로 이동하는지 확인하세요.
3. 배포합니다. 이 명령은 `build/`를 만들어 `gh-pages` 브랜치에 올립니다. 몇 분 뒤 <https://myungjinki.com/>에 반영돼요.

   ```bash
   npm run deploy
   ```

   `npm run deploy`는 바뀐 파일이 없으면 `Published`라고만 쓰고 아무것도 올리지 않습니다. 실제로 올라갔는지는 GitHub에서 `gh-pages` 브랜치에 새 커밋이 생겼는지 보고 확인하세요.

## 확인 방법

아래 명령이 오류 없이 끝나고 `build/index.html`이 생기면 통과입니다. 에이전트가 따르는 검증 절차는 [AGENTS.md](AGENTS.md#검증)에 있어요.

```bash
npm run build
```

## 구성

| 항목 | 쓰는 것 |
|---|---|
| 환경 | Create React App(Webpack·Babel 포함) |
| 언어 | TypeScript |
| UI | React |
| CSS | styled-components, Pico CSS |
| 라우터 | React Router |
| 배포 | gh-pages |

- CSS: Pico CSS는 `public/index.html`에서 CDN으로 불러옵니다.
- 방문 수: Cloudflare Web Analytics로 셉니다. 코드는 `public/index.html`의 닫는 `body` 태그 바로 앞에 있습니다.

## 문서

- [문서 목록](docs/README.md): `docs/`에 있는 문서를 모아 두었어요.
- [작업 지침](AGENTS.md): 에이전트가 따르는 검증 규칙과 구현 규칙, 스스로 정하는 일과 확인받는 일을 적었습니다.

## 라이선스

별도 라이선스를 두지 않았습니다. 코드를 다시 쓰려면 먼저 물어봐 주세요.
