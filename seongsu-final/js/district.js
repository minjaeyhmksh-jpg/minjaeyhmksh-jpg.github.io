// 본 데이터는 통계청 통계지리정보서비스(SGIS, https://sgis.kostat.go.kr)에서
// 공공누리 제1유형으로 개방한 행정동 경계를 가공한 것이며(가공: vuski/admdongkor,
// https://github.com/vuski/admdongkor), CC BY 4.0으로 배포됩니다.
// https://creativecommons.org/licenses/by/4.0/ • 2026.10.01 성수 4개 행정동 결합, 좌표 변환.
// 지도 탐색에 쓰는 참고 경계. tools/build_district.py 및 tools/district-source.md 참조.
(function(A){
  const source='SGIS / vuski/admdongkor 2026-10-01',codes=["11200650","11200660","11200670","11200690"];
  const rings=[[[37.5291012,127.0565666],[37.5401863,127.0628263],[37.5421509,127.0639434],[37.5483113,127.067499],[37.5482561,127.0665851],[37.5480889,127.0631071],[37.5481027,127.0622537],[37.5481211,127.0620555],[37.5482078,127.0611253],[37.5483265,127.0600442],[37.5485091,127.0592523],[37.548647,127.0586541],[37.5487482,127.058294],[37.5490092,127.0573712],[37.5490496,127.0572607],[37.5492627,127.056687],[37.5493586,127.0564303],[37.5494869,127.0560878],[37.5500919,127.0545814],[37.5508377,127.0521825],[37.5516885,127.0525163],[37.5526397,127.049335],[37.5528768,127.0480047],[37.5528844,127.047934],[37.5529822,127.0470071],[37.5529927,127.0469072],[37.5530149,127.0466942],[37.5530203,127.0466404],[37.5530053,127.0444972],[37.5527041,127.0417609],[37.5529151,127.0398348],[37.5527715,127.0400513],[37.5524973,127.0404648],[37.5513308,127.0400617],[37.5481594,127.0343763],[37.5467481,127.0324952],[37.5467171,127.0323615],[37.5465682,127.0312214],[37.5462711,127.0303983],[37.5461451,127.0307486],[37.5460554,127.0309125],[37.5459561,127.0310936],[37.5456286,127.0309985],[37.5452646,127.0308928],[37.5425063,127.0315043],[37.541302,127.0334009],[37.537886,127.0359933],[37.5358382,127.0359011],[37.5358972,127.0403083],[37.5339997,127.0466687],[37.5325522,127.0490584],[37.5291012,127.0565666]]];
  const ring=rings[0];
  const ys=ring.map(p=>p[0]),xs=ring.map(p=>p[1]);
  const bounds=[[Math.min(...ys),Math.min(...xs)],[Math.max(...ys),Math.max(...xs)]];
  function contains(point){
    if(!Array.isArray(point))return false;
    const [y,x]=point;
    if(!Number.isFinite(y)||!Number.isFinite(x)||
        y<bounds[0][0]||y>bounds[1][0]||x<bounds[0][1]||x>bounds[1][1])return false;
    let inside=false;
    const eps=1e-10;
    for(let i=1;i<ring.length;i++){
      const [ay,ax]=ring[i-1],[by,bx]=ring[i];
      if(y<Math.min(ay,by)-eps||y>Math.max(ay,by)+eps)continue;
      const dy=by-ay,dx=bx-ax;
      if(x>=Math.min(ax,bx)-eps && x<=Math.max(ax,bx)+eps &&
        Math.abs((y-ay)*dx-(x-ax)*dy)<=eps*(Math.abs(dx)+Math.abs(dy)))return true;
      if((ay>y)!==(by>y) && x<ax+dx*(y-ay)/dy)inside=!inside;
    }
    return inside;
  }
  A.district={rings,bounds,contains,source,codes};
  if(typeof module!=='undefined')module.exports=A.district;
})(globalThis.Alley=globalThis.Alley||{});
