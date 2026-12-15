/* 기존 그림을 같은 기능의 설명과 복습, 학생 출력물에 함께 쓴다. */
(function(){
 const names=["편집 가능한 작업지시 초안", "문단 구조를 고친 한글 파일", "쪽 설정이 있는 지시문", "제목 서식을 적용한 문서", "번호 문단 작업 순서표", "탭 정렬된 인계 항목", "교정 표시와 반영본", "한글 작업지시문 1차본", "편집 가능한 부품표", "표 서식을 고친 파일", "그림을 배치한 보고서", "그림 번호·설명 포함 원본", "쪽별 배치 수정본", "쪽 번호가 표시된 보고서", "가독성 수정 기록", "최종 한글 원본과 출력본", "편집 가능한 인계용 한글 파일"];
 const figures={3:'pages',8:'style',11:'table',14:'chartparts',16:'eq',19:'shape',20:'shape',24:'doc3',25:'doc3',26:'doc12',28:'pages'};
 const week=[1,1,8,8,3,3,4,4,4,9,10,9,10,10,10,7,7,11,11,11,12,13,4,2,5,10,16,17];
 const other={2:[13,14,16],5:[2,6,7],8:[5,6],10:[10,12],15:[15],21:[12,15],22:[14,15],23:[13],24:[6,14],26:[16,17],28:[7,8,16]};
 window.LESSON.forEach((s,i)=>{
  const n=i+1,w=week[i],m=w<=8?1:2,stem=m===1?'work-order':'report-layout';
  const pad=v=>String(v).padStart(2,'0');
  if(!s.fig&&figures[n])s.fig=figures[n];
  s.materialId='itqh-'+n;
  s.materials=[
   {label:'응용 · '+w+'주 '+names[w-1],url:'handout/w'+pad(w)+'.html'},
   {label:'응용 · 한글 시작 파일 · '+(m===1?'브래킷 포장 작업지시':'조립 작업대 점검 보고서'),url:'files/'+(m===1?'work-order-start.hwp':'report-base-start.hwp')},
   {label:'응용 · '+w+'주 PC 짝 실습',url:'handout/class-w'+pad(w)+'.html#practice'},
   {label:'응용 · '+(m===1?'지시문':'보고서')+' 보충지',url:'handout/m'+m+'-plus.html'},
   {label:'응용 · 모듈 설명과 보기',url:stem+'.html?w='+w+'#slides'},
   {label:'응용 · 실습 파일 과제',url:stem+'.html?w='+w+'#assignment'}
  ];
  if(m===2)s.materials.push({label:'응용 · 작업대 그림',url:'files/workbench.png'},{label:'응용 · 압축기 그림',url:'files/compressor.png'});
  if([10,11,12,13,14,15,26,28].includes(n))s.materials.push({label:'응용 · 포장 라인 생산 기록 한글 파일',url:'files/production-sample.hwp'});
  for(const v of other[n]||[])s.materials.push({label:'응용 · '+v+'주 '+names[v-1],url:'handout/w'+pad(v)+'.html'},{label:'응용 · '+v+'주 짝 실습',url:'handout/class-w'+pad(v)+'.html#practice'});
 });
 const q=new URLSearchParams(location.search);
 if(q.has('bp-slide')||q.has('bp-sheet'))window.openItqLesson();
})();