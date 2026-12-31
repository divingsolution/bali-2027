const btCopy=document.getElementById('bt-copy-inquiry');
if(btCopy)btCopy.addEventListener('click',async()=>{
  const message='[발리 프라이빗 보팅 다이빙 여행 문의]\n일정: 2027년 8월 25–30일\n1인 US$1,300 · 다이빙 리조트 2인 1실 기준\n총 7~8회 다이빙 · 전 일정 프라이빗 보팅\n참가 희망 인원: \n보유 다이빙 자격: \n총 다이빙 로그 수: \n문의사항: ';
  const status=document.getElementById('bt-copy-status');
  try{await navigator.clipboard.writeText(message);status.textContent='복사했습니다. 카카오톡 상담창에 붙여넣어 주세요.'}
  catch{status.textContent='문구 복사가 지원되지 않습니다. 카카오톡에서 발리 여행 참가 인원·자격·로그 수를 알려주세요.'}
});

// Point cards highlight their real geographic location without hiding content.
const btPointButtons=[...document.querySelectorAll('[data-map-select]')];
function btSelectPoint(key){
  btPointButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mapSelect===key)));
  document.querySelectorAll('[data-map-marker]').forEach(marker=>marker.classList.toggle('is-selected',marker.dataset.mapMarker===key));
}
btPointButtons.forEach(button=>button.addEventListener('click',()=>btSelectPoint(button.dataset.mapSelect)));
if(btPointButtons.length)btSelectPoint('penida');
