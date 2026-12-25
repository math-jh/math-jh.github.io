# 대문 그림 (일엽쌍곡면 실 모형)

홈 배경 영상·About 영상·정지 이미지(`assets/images/Pages/Home/Hyperboloid*`)를 만드는 장면 스크립트.
검은 상자 위 일엽쌍곡면 실 모형을 Blender(Cycles)로 렌더한다. 위 고리를 α만큼 돌리면 실이 한 족의
직선이 되고, α가 +100° → 0°(원기둥) → −100°(반대 족)로 왕복한다. |α| = 180°는 원뿔(특이점)이라 쓰지 않는다.

```
scene.py    장면 전체 (모형·재질·커튼·조명·카메라). 기본값이 게시된 대문이다
encode.sh   렌더 프레임 → 홈 영상·About 영상·정지 이미지
```

## 렌더

Blender 는 맥 미니에서 돈다 (Pi 에는 없다). 반 주기(385장)만 렌더하고 나머지 반은 역재생으로 잇는다.
이미 있는 프레임은 건너뛰므로 중단돼도 같은 명령으로 이어진다.

```
Blender -b --factory-startup -P scene.py -- --mode stills --alphas 100,0,-100 --out DIR   # 시험 정지
Blender -b --factory-startup -P scene.py -- --mode anim --out DIR                         # 본 렌더
```

기본 해상도 2880×1152(1440px 폭 창의 2배)에서 M4 GPU 로 한 장에 약 17초, 본 렌더는 약 1시간 50분.
`--res 950x380 --samples 64` 로 낮추면 시험이 빠르다.

## 인코딩

```
bash scripts/hero/encode.sh DIR    # → assets/images/Pages/Home/Hyperboloid{.mp4,_wind.mp4,.jpg}
```

게시본의 렌더 프레임은 Pi `~/backups/blog-hero-render/anim_v3` 에 있다 (동기화 밖). 압축 설정만 바꿀 때는
다시 렌더하지 않고 이것으로 인코딩한다.

## 사이트 쪽

- 홈(`_pages/*/home.md`): `header.overlay_image` = 정지 이미지, `header.loop_video` = 배경 영상.
- About(`_pages/*/About.md`): `header.image` = 포스터, `header.loop_video` = `_wind` 영상,
  `header.scroll_wind: true` 면 스크롤하는 만큼 영상이 감긴다(`_includes/hero-scroll-wind.html`).
- 처리는 `_includes/page__hero.html`, 꾸밈은 `_sass/_subject-cards.scss`.

# 기타 과목홈 배너

LLM 작업실·블로그 개발·주변기기 과목홈의 선 그림은 `misc_splash.py`가 그린다
(`python3 scripts/hero/misc_splash.py` → `assets/images/Misc/splash/*.svg`, 산출물도 커밋한다).
각 과목홈의 frontmatter `splash:`가 가리킨다. 수학 과목홈 배너는 `_plugins/subject_splash.rb`가 빌드 때 만든다.
