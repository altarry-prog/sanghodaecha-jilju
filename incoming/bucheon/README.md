# 달리면서 만나는 부천

매 구간에서 도로 옆에 먼저 그림이 보이고, 가까이 가면 장소 이름을 읽을 수 있게 합니다. 16장을 한 번에 불러오지 말고 다음 지점의 간판만 준비해 주세요. 게임용으로 단순화한 풍경이며 실제 지리와 동선을 그대로 재현한 지도는 아닙니다.

| 구간 예시 | 진행 순서 |
| --- | --- |
| 호수와 만화 | 수피아 → 한옥체험마을 → 한국만화박물관 → 시민의강 → 상동도서관 |
| 원미산 봄길 | 부천종합운동장 → 원미산 진달래동산 → 원미도서관 |
| 꽃길 | 부천자연생태공원 → 백만송이장미원 → 수주도서관 |
| 야간 배송 | 부천아트벙커B39 → 심곡천 → 부천아트센터 → 부천천문과학관 → 별빛마루도서관 |

게임에서 정해진 도착 도서관을 유지하고, 지점 순서는 구간별로 골라 쓰세요. 그림은 도로 바깥에 있는 관광 안내판, 버스 정류장 광고면, 건물 벽화에 번갈아 배치해 주세요. 마지막 도착 시에는 기존 별빛마루 3D 모형이 잘 보이게 안내판을 치웁니다. 공식 핸썹이 원본은 일부 정류장에서만 작게 보여 주세요.

## 연결

같은 경로에 모듈과 WebP 16개를 복사해 HTTP로 제공합니다. 원본 시트는 배포에서 제외합니다. 모듈 없이 아래 그림에 직접 한글을 붙여도 됩니다.

```js
import {roadSign, createMarker} from './bucheon/landmarks.mjs'
// 길가의 가로 6, 세로 5 평면에 쓸 캔버스. 다음 구간을 준비할 때 한 번만 호출.
const canvas = await roadSign('supia')
// Three.js를 쓰는 경우
const map = new THREE.CanvasTexture(canvas)
map.colorSpace = THREE.SRGBColorSpace
// MeshBasicMaterial에 map을 넣고 구간이 끝나면 map.dispose() 호출
```

화면에 작게 띄우고 싶을 때는 다음을 사용합니다. 같은 장소에 길가 간판과 화면 알림을 겹치지 마세요.

```js
const hud = createMarker(gameOverlay) // position: relative 또는 absolute인 기존 HUD
await hud.show('manhwa') // 체크포인트 통과 이벤트에서 한 번 호출
// 코스 종료 이벤트에서 hud.dispose()
```

기본 노출 시간은 2.5초, 간격은 최소 9초입니다. 바로 직전 지점의 재표시와 중복 로딩을 막습니다. 터치 입력을 가로채지 않습니다. 화면 우측 상단에 다른 UI가 있으면 부모의 CSS 변수 `--bucheon-top`으로 조정하세요.

## 그림 목록

| ID | 지점 | 미리보기 |
| --- | --- | --- |
| `supia` | 상동호수공원 수피아 | <img src="supia.webp" width="190" alt="상동호수공원 수피아"> |
| `hanok` | 부천한옥체험마을 | <img src="hanok.webp" width="190" alt="부천한옥체험마을"> |
| `manhwa` | 한국만화박물관 | <img src="manhwa.webp" width="190" alt="한국만화박물관"> |
| `river` | 시민의강 | <img src="river.webp" width="190" alt="시민의강"> |
| `azalea` | 원미산 진달래동산 | <img src="azalea.webp" width="190" alt="원미산 진달래동산"> |
| `stadium` | 부천종합운동장 | <img src="stadium.webp" width="190" alt="부천종합운동장"> |
| `eco` | 부천자연생태공원 | <img src="eco.webp" width="190" alt="부천자연생태공원"> |
| `rose` | 도당동 백만송이장미원 | <img src="rose.webp" width="190" alt="도당동 백만송이장미원"> |
| `arts` | 부천아트센터 | <img src="arts.webp" width="190" alt="부천아트센터"> |
| `b39` | 부천아트벙커B39 | <img src="b39.webp" width="190" alt="부천아트벙커B39"> |
| `stars` | 부천천문과학관 | <img src="stars.webp" width="190" alt="부천천문과학관"> |
| `simgok` | 심곡천 | <img src="simgok.webp" width="190" alt="심곡천"> |
| `sangdong` | 상동도서관 | <img src="sangdong.webp" width="190" alt="상동도서관"> |
| `suju` | 수주도서관 | <img src="suju.webp" width="190" alt="수주도서관"> |
| `wonmi` | 원미도서관 | <img src="wonmi.webp" width="190" alt="원미도서관"> |
| `byeolbit` | 별빛마루도서관 | <img src="byeolbit.webp" width="190" alt="별빛마루도서관"> |

## 참고

[도서관 사진·조감도](https://github.com/altarry-prog/bucheon-diorama/tree/main/data/photos/libraries) · [별빛마루 게임 모형](../../refs/ref_byeolbit.jpg) · [상동호수공원](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172001004) · [문화공간](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172002003) · [한국만화박물관](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172001006) · [부천아트센터](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172001007) · [백만송이장미원](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172001001) · [진달래동산](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172001003) · [자연생태공원](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172002001) · [종합운동장](https://www.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=148006002001001) · [시민의강](https://bike.bucheon.go.kr/site/homepage/menu/viewMenu?menuid=154001004002007) · [심곡천](https://bucheon.go.kr/site/homepage/menu/viewMenu?menuid=172003005002)
