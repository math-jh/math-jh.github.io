# 수학 달력 PDF

A4 열네 쪽: 표지, 열두 달(블로그 그림 한 장과 날짜 칸), 기념일 목록.

```bash
node scripts/math-calendar/make-calendar.mjs 2027 --out assets/calendar/2027-ko.pdf
node scripts/math-calendar/make-calendar.mjs 2027 --en --out assets/calendar/2027-en.pdf
```

- 기념일은 `_data/doodles.yml`에서 읽는다. 두들을 더하면 달력에도 나온다.
- 공휴일은 한국천문연구원의 [달력자료](https://astro.kasi.re.kr/kor/life/post/calendarData)에서 받아 `holidays/<연도>.json`에 남긴다. 대체공휴일과 음력 명절이 들어 있는 공식 표다. 파일이 있으면 다시 받지 않는다. 임시공휴일이 생기거나 표가 고쳐지면 파일을 지우고 다시 돌린다. 이듬해 월력요항은 보통 6월 말에 나오고, 그 전의 표는 확정본이 아니다.
- 표의 요일을 실제 요일과 맞춰 보고, 어긋나거나 빠진 공휴일이 있으면 멈춘다.
- 달마다의 그림은 `months.yml`에 적는다. 발행된 글의 그림만 쓸 수 있고, 아니면 멈춘다.
- 그림은 400dpi 그림 한 장으로 굽는다. 반투명과 마스크를 그대로 두면 애플의 PDF 렌더러가 잘못 그린다.
- 글꼴은 빌드된 `_site`에서 읽는다. 도는 동안 `full-rebuild.sh`를 돌리지 않는다.
- 마빈의 방 달력 창에 걸려 있다. 해가 바뀌면 두 벌을 새로 만들고 `assets/js/custom/Room.js`의 `PRINTED`를 그해로 고친다. 그 전에는 링크가 나오지 않는다. 두들이나 그림을 바꿨으면 그해 것도 다시 만든다.
- 영어판에는 한국의 공휴일을 넣지 않는다. 그림 아래의 글은 `months.yml`의 `en`이다.
