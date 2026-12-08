# Donghyeon Noh — Portfolio

Astro로 만든 정적 포트폴리오 사이트입니다. `main`에 push하면 GitHub Actions가 GitHub Pages로 자동 배포합니다.

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성
```

## 처음 배포하기

1. GitHub에서 `<username>.github.io` 이름으로 **public** 저장소를 만듭니다.
2. `astro.config.mjs`의 `site`를 `https://<username>.github.io`로 바꿉니다.
3. push 합니다.
   ```bash
   git init && git add . && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
4. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정합니다.
5. Actions 탭에서 배포가 끝나면 `https://<username>.github.io`에서 확인할 수 있습니다.

> 저장소 이름을 `portfolio`처럼 다르게 하면 주소가 `https://<username>.github.io/portfolio`가 됩니다. 이 경우 `astro.config.mjs`에 `base: '/portfolio'`를 추가하세요. 내부 링크는 이미 `BASE_URL`을 따르도록 되어 있습니다.

## 내용 고치기

| 무엇을 | 어디서 |
|---|---|
| 이름, 소개 문구, 이메일, GitHub/LinkedIn, 대표 영상 | `src/data/site.ts` |
| 경력, 논문·특허, 학력 | `src/data/site.ts` |
| 프로젝트 카드와 상세 페이지 | `src/content/projects/*.md` (파일 1개 = 프로젝트 1개) |
| 색, 글꼴, 간격 | `src/styles/global.css` 맨 위 `:root` |

### 프로젝트 추가

`src/content/projects/new-project.md`를 만들면 카드와 `/projects/new-project/` 상세 페이지가 자동으로 생깁니다.

```md
---
title: New Project
period: "2027.01 – 2027.03"   # 따옴표 필수
summary: 카드에 보일 한두 문장 요약
tags: [C++, ROS]
order: 7                       # 카드 정렬 순서
youtube: AbCdEf12345           # 선택: 상세 페이지 영상 (YouTube ID)
thumbnail: /images/new.jpg     # 선택: 카드 이미지 (public/images/new.jpg)
github: https://github.com/... # 선택
---

## Overview
본문은 Markdown으로 자유롭게 작성합니다.
```

- **영상**은 YouTube(일부 공개)에 올리고 ID만 넣으세요. GitHub는 파일 하나에 100MB 제한이 있습니다.
- **썸네일 이미지**는 `public/images/`에 넣고 `/images/파일명`으로 적습니다. 가로세로 16:9가 가장 잘 맞습니다.

### 포인트 컬러 바꾸기

`src/styles/global.css`의 `--accent` 값을 바꾸세요. 딥 네이비 `#1F3A5F`, 딥 그린 `#2F4F3E`, 테라코타 `#A4472F`.

## 남은 할 일

- [ ] `astro.config.mjs` 의 `site`
- [ ] `src/data/site.ts` 의 `[EMAIL]`, `[USERNAME]`, `[START]`, `[UNIVERSITY]`, `heroYoutube`
- [ ] 각 프로젝트의 `thumbnail` / `youtube`와 본문 (Overview, My role, Results)
- [ ] 논문 링크(`research[].url`)
