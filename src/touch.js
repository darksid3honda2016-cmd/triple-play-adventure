/* stop the browser treating game gestures as scroll, pull-to-refresh, swipe-back or zoom */
let x=0,y=0;const opt={passive:false};
const play=t=>t.closest?.('#screen.play')&&!t.closest('button,#modal');
document.addEventListener('touchstart',e=>{const t=e.touches[0];x=t.clientX;y=t.clientY;
 if(e.cancelable&&(play(e.target)||((x<24||x>innerWidth-24)&&!e.target.closest('button,input'))))e.preventDefault()},opt);
document.addEventListener('touchmove',e=>{const t=e.touches[0],dx=t.clientX-x,dy=t.clientY-y;x=t.clientX;y=t.clientY;
 let ok=false;if(e.touches.length===1&&!play(e.target)&&Math.abs(dy)>=Math.abs(dx))
  for(let n=e.target;n&&n!==document.body;n=n.parentElement){if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY)){ok=dy>0?n.scrollTop>0:n.scrollTop+n.clientHeight<n.scrollHeight-1;break}}
 if(!ok&&e.cancelable)e.preventDefault()},opt);
for(const ev of['gesturestart','gesturechange','contextmenu','selectstart'])document.addEventListener(ev,e=>{if(e.target.tagName!=='INPUT')e.preventDefault()},opt);
