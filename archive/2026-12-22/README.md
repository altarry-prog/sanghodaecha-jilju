# 상호대차 질주 · 부천 코스 이미지

## 타이틀과 UI

게임에 쓸 기본 이미지 5개를 incoming에 모았다. 부천시립도서관 표식을 넣기 전의 배경은 originals에 따로 보관했다.

| 파일 | 크기 | 적용 방법 |
| --- | --- | --- |
| title_wide.png | 1536×1024 | 왼쪽 위 하늘에 두 줄 로고를 배치한다. 원본 기준 x 36, y 76, 폭 550px로 시작한다. |
| title_tall.png | 1024×1536 | 중앙 상단 하늘에 배치한다. 원본 기준 x 137, y 30, 폭 750px로 시작한다. |
| logo_main.png | 1536×1024 | 투명 배경. 상호대차 질주 두 줄 로고 |
| logo_small.png | 1024×1024 | 투명 배경. 작은 정사각형 영역에 쓰는 질주 로고 |
| ui_icons.png | 1536×1152 | 투명 배경. 384×384px 4열 3행. 맨 왼쪽 위가 원점이며 ui_icons.json에 12개 영역을 기록했다. |

## 부천 코스 장면

scenes의 가로 그림은 모두 1536×1024이다. 실제 도로와 이동 경로를 단순화한 게임 연출용 이미지다.

1. route_manhwa.png에서 한국만화박물관의 말풍선과 연필 조형물을 지나간다. 뒤에서 본 트럭의 책갈피가 다음 장면을 잇는다.
2. route_sangdong_lake.png에서 상동호수공원과 수피아 온실을 지난다. 진행 안내판 옆에 핸썹이 입간판을 한 번만 배치했다.
3. arrival_sangdong.png에서 상동도서관 앞에 정차한다. 이때 배경 음악과 속도 효과를 멈춘다.

## 모형과 참고 자료

- models/sangdong.glb는 기존 부천 디오라마 프로젝트의 상동도서관 모형이다. 파일에 텍스처 5개가 포함되어 있다. 단위는 미터이고 바닥 중앙이 원점이다. +Y가 위, -Z가 북쪽이다. 건물 높이와 태양광 패널 배치는 추정값이다. 도착 그림은 외관 사진을 바탕으로 그렸다.
- [모형 출처와 제작 방식](https://github.com/altarry-prog/bucheon-diorama/blob/main/web/models/sangdong-출처.md) · [도서관 외관 사진](https://github.com/altarry-prog/bucheon-diorama/tree/main/data/photos/libraries) · [핸썹이 참고 그림](https://github.com/altarry-prog/bucheon-diorama/blob/main/src/sns/assets/handsup-front.png)
- [게임 모델 참고 그림](https://github.com/altarry-prog/sanghodaecha-jilju/tree/main/refs) · [부천시립도서관 BI 발표 자료](https://www.newsis.com/view/NISX20170421_0014846520) · [상동호수공원·수피아](https://bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172001004) · [한국만화박물관](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172001006)
- 트럭에 보이는 도서관 심벌과 핸썹이 입간판은 참고 이미지를 바탕으로 그림 안에 다시 그렸다. 공식 인쇄 원본과 세부 형태가 다를 수 있다.
