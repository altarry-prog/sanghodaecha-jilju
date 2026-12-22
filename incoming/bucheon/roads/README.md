# 부천 길 16곳

한 장소마다 두 가지 구도가 있습니다. 두 그림은 같은 이름의 768×512 WebP입니다. 사진과 조감도를 바탕으로 게임에 맞게 건물과 길을 각색했습니다. 실제 도로의 차선, 길 찾기, 이동 순서와는 차이가 있습니다.

| 장소 | 길가 안내판 | 운전자 시점 |
| --- | --- | --- |
| 부천한옥체험마을 | <img src="../hanok.webp" alt="부천한옥체험마을 안내판" width="240"> | <img src="hanok.webp" alt="부천한옥체험마을 주행 시점" width="240"> |
| 한국만화박물관 | <img src="../manhwa.webp" alt="한국만화박물관 안내판" width="240"> | <img src="manhwa.webp" alt="한국만화박물관 주행 시점" width="240"> |
| 시민의강 | <img src="../river.webp" alt="시민의강 안내판" width="240"> | <img src="river.webp" alt="시민의강 주행 시점" width="240"> |
| 도당동 백만송이장미원 | <img src="../rose.webp" alt="도당동 백만송이장미원 안내판" width="240"> | <img src="rose.webp" alt="도당동 백만송이장미원 주행 시점" width="240"> |
| 부천아트센터 | <img src="../arts.webp" alt="부천아트센터 안내판" width="240"> | <img src="arts.webp" alt="부천아트센터 주행 시점" width="240"> |
| 부천아트벙커B39 | <img src="../b39.webp" alt="부천아트벙커B39 안내판" width="240"> | <img src="b39.webp" alt="부천아트벙커B39 주행 시점" width="240"> |
| 부천천문과학관 | <img src="../stars.webp" alt="부천천문과학관 안내판" width="240"> | <img src="stars.webp" alt="부천천문과학관 주행 시점" width="240"> |
| 심곡천 | <img src="../simgok.webp" alt="심곡천 안내판" width="240"> | <img src="simgok.webp" alt="심곡천 주행 시점" width="240"> |
| 상동호수공원 수피아 | <img src="../supia.webp" alt="상동호수공원 수피아 안내판" width="240"> | <img src="supia.webp" alt="상동호수공원 수피아 주행 시점" width="240"> |
| 부천종합운동장 | <img src="../stadium.webp" alt="부천종합운동장 안내판" width="240"> | <img src="stadium.webp" alt="부천종합운동장 주행 시점" width="240"> |
| 원미산 진달래동산 | <img src="../azalea.webp" alt="원미산 진달래동산 안내판" width="240"> | <img src="azalea.webp" alt="원미산 진달래동산 주행 시점" width="240"> |
| 부천자연생태공원 | <img src="../eco.webp" alt="부천자연생태공원 안내판" width="240"> | <img src="eco.webp" alt="부천자연생태공원 주행 시점" width="240"> |
| 상동도서관 | <img src="../sangdong.webp" alt="상동도서관 안내판" width="240"> | <img src="sangdong.webp" alt="상동도서관 주행 시점" width="240"> |
| 수주도서관 | <img src="../suju.webp" alt="수주도서관 안내판" width="240"> | <img src="suju.webp" alt="수주도서관 주행 시점" width="240"> |
| 원미도서관 | <img src="../wonmi.webp" alt="원미도서관 안내판" width="240"> | <img src="wonmi.webp" alt="원미도서관 주행 시점" width="240"> |
| 별빛마루도서관 | <img src="../byeolbit.webp" alt="별빛마루도서관 안내판" width="240"> | <img src="byeolbit.webp" alt="별빛마루도서관 주행 시점" width="240"> |

## 주행 화면에 연결하기

1. [기존 모듈](../landmarks.mjs)의 지점 ID를 그대로 사용합니다. 부천을 알리는 안내판은 코스 한가운데 길가에 세워 주세요. 앞차와 부딪힐 수 있는 지점과 조작부는 피합니다.
2. 같은 지점의 도로 그림은 멀리 보이는 커브 배경이나 구간 전환에 사용해 주세요. 그림 속 도로와 실제 조종하는 3D 도로를 동시에 정면에 겹치지 않습니다. 상동 6판과 최종 별빛마루는 기존 도착 건물 모형이 드러나도록 해 주세요.
3. 현재와 다음 지점만 불러오고 원본 PNG 시트는 배포에서 제외합니다. 간판의 지명과 핸썹이 공식 원본은 게임에서 별도로 올립니다.

```js
import { places } from '../landmarks.mjs' // 이 폴더 기준
const point = places.find(p => p.id === 'stars')
const approach = new Image()
approach.src = new URL('./roads/' + point.id + '.webp', point.url).href
await approach.decode()
// 전환 배경에 approach를 넣고 point.name을 게임 폰트로 표시
```

[전체 적용 방법](../README.md) · [원미산 드리프트](../scenes/route_wonmi.png) · [상동호수공원 점프](../../scene_mid.png) · [별빛마루 도착](../../ending_wide.png)
