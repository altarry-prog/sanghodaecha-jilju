// 각 지점에 도달할 때만 URL을 요청한다. 모듈과 그림은 같은 폴더에 둔다.
export const places = [
  ['supia', '상동호수공원 수피아'],
  ['hanok', '부천한옥체험마을'],
  ['manhwa', '한국만화박물관'],
  ['river', '시민의강'],
  ['azalea', '원미산 진달래동산'],
  ['stadium', '부천종합운동장'],
  ['eco', '부천자연생태공원'],
  ['rose', '도당동 백만송이장미원'],
  ['arts', '부천아트센터'],
  ['b39', '부천아트벙커B39'],
  ['stars', '부천천문과학관'],
  ['simgok', '심곡천'],
  ['sangdong', '상동도서관'],
  ['suju', '수주도서관'],
  ['wonmi', '원미도서관'],
  ['byeolbit', '별빛마루도서관'],
].map(([id,name])=>({id,name,url:new URL('./'+id+'.webp',import.meta.url).href}));

export async function roadSign(id) {
  const place = places.find(p => p.id === id);
  if (!place) throw new RangeError('Unknown landmark ' + id);
  const img = new Image();
  img.src = place.url;
  await img.decode();
  const sign = document.createElement('canvas');
  sign.width = 768;
  sign.height = 640;
  const ctx = sign.getContext('2d');
  ctx.fillStyle = '#17303A';
  ctx.fillRect(0,0,768,640);
  ctx.drawImage(img,10,10,748,500);
  ctx.fillStyle = '#FFC83D';
  ctx.fillRect(10,510,748,8);
  ctx.fillRect(32,536,132,74);
  ctx.beginPath();
  ctx.moveTo(32,610); ctx.lineTo(32,625); ctx.lineTo(98,610);
  ctx.lineTo(164,625); ctx.lineTo(164,610); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 45px "Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif';
  ctx.fillStyle = '#17303A';
  ctx.fillText('부천',98,575,118);
  ctx.fillStyle = '#FFF1D6';
  ctx.font = 'bold 60px "Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif';
  ctx.fillText(place.name,461,577,558);
  sign.setAttribute('aria-label', '부천 · '+place.name);
  return sign;
}

// 선택 사항. 코스별로 한 번 만들고 종료 시 dispose()로 해제한다.
export function createMarker(parent, {duration=2500,cooldown=9000}={}) {
  const node = document.createElement('div');
  node.style.cssText = 'position:absolute;pointer-events:none;top:var(--bucheon-top,calc(env(safe-area-inset-top,0px) + 60px));right:calc(env(safe-area-inset-right,0px) + 10px);width:min(45vw,210px,44vh);line-height:0;border-radius:10px;overflow:hidden;box-shadow:0 3px 7px #17303a55';
  node.hidden = true;
  node.setAttribute('role','status');
  parent.append(node);
  let timer, prev, ready = 0, disposed = false, pending = false;
  return {
    async show(id) {
      if(disposed || pending || id === prev || performance.now() < ready) return false;
      pending = true;
      try {
        const sign = await roadSign(id);
        if (disposed) return false;
        sign.style.width = '100%';
        node.replaceChildren(sign);
        node.hidden = false;
        prev = id;
        ready = performance.now() + cooldown;
        clearTimeout(timer);
        timer = setTimeout(()=>{node.hidden = true;node.replaceChildren()},duration);
        return true;
      } catch {return false}
      finally {pending = false}
    },
    dispose() {disposed = true; clearTimeout(timer); node.remove()}
  };
}
