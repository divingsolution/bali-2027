const btCopy=document.getElementById('bt-copy-inquiry');
if(btCopy)btCopy.addEventListener('click',async()=>{
  const message='[발리 프라이빗 보팅 다이빙 여행 문의]\n일정: 2027년 8월 25–30일\n1인 US$1,300 · 히포다이빙발리 2인 1실 기준\n총 7~8회 다이빙 · 전 일정 프라이빗 보팅\n참가 희망 인원: \n보유 다이빙 자격: \n총 다이빙 로그 수: \n문의사항: ';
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


// Photo links also work in browsers without a native dialog.
const btStayViewer=document.querySelector('.bt-stay-viewer');
if(btStayViewer && typeof btStayViewer.showModal==='function'){
  const photo=btStayViewer.querySelector('img');
  const caption=btStayViewer.querySelector('figcaption');
  document.querySelectorAll('.bt-stay-photos a').forEach(link=>{
    link.addEventListener('click',event=>{
      if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button!==0)return;
      event.preventDefault();
      photo.alt=link.querySelector('img').alt;
      photo.src=link.href;
      caption.textContent='히포다이빙발리 · '+link.querySelector('span').textContent;
      btStayViewer.showModal();
    });
  });
  btStayViewer.addEventListener('click',event=>{
    if(event.target===btStayViewer)btStayViewer.close();
  });
}
