# Arrayst Memory Journal

`Arrayst Islands`에서 사용하는 커스텀 Ghost 테마입니다.

- 3D 섬 메인 화면
- Daily, Hobby, Dev 카테고리 허브
- 카테고리별 글 상세 디자인
- Contact 페이지와 이메일, GitHub, LinkedIn 링크

## 작업 위치

이 저장소의 루트가 Ghost 테마 원본입니다. 디자인 수정은 `assets/`, `partials/`, `*.hbs` 파일에서 진행합니다.

## 검사와 ZIP 생성

```bash
npx --yes gscan@latest .
./scripts/build-theme.sh
npx --yes gscan@latest -z dist/arrayst-memory-journal.zip
```

생성된 `dist/arrayst-memory-journal.zip`을 Ghost 관리자 화면의 **Settings → Theme → Upload theme**에서 업로드하면 됩니다.

## 공개 페이지

- Blog: https://blog.arrayst.co.kr/
- Contact: https://blog.arrayst.co.kr/contact/

