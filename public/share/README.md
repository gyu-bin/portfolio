# SNS · 썸네일 에셋

링크 공유 시 자동으로 붙는 OG 이미지와, 쓰레드·인스타 등에 직접 올릴 PNG 모음입니다.

## 자동 (링크 미리보기)

- `/opengraph-image` — 카카오·쓰레드·X 링크 공유 시 미리보기
- `/twitter-image` — X 카드

## 수동 업로드용 PNG

| 파일 | 크기 | 용도 |
|------|------|------|
| `og-landscape.png` | 1200×630 | 링크 대신 이미지로 올릴 때, 블로그·노션 |
| `threads-square.png` | 1080×1080 | 인스타·쓰레드 정사각 피드 |
| `threads-portrait.png` | 1080×1350 | 쓰레드·인스타 세로(4:5) |

## 스크린샷

`screenshots/` — 실제 사이트 캡처 (히어로, 스타일, AI 데모, 모바일)

## 다시 생성하기

```bash
# 썸네일 PNG (로컬 서버 필요)
npm run build && npm run start -- -p 3001
# 다른 터미널:
npm run generate:share

# 또는 배포 URL에서 바로
SITE_URL=https://portfolio-eta-lake-60.vercel.app npm run generate:share

# 스크린샷
npm run screenshot:site
```

온라인에서 바로 받기: `https://your-domain/api/og?variant=square`
