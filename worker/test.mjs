import fs from 'fs';
let src=fs.readFileSync('worker.js','utf8').replace('export default','globalThis.__W=')+'\nglobalThis.__X={buildMessages,parseJson,valid,generate,CONFIG};';
(0,eval)(src);
const W=globalThis.__W,X=globalThis.__X;let fails=0;const ok=(c,m)=>{console.log(c?'ok  ':'FAIL',m);if(!c)fails++};
const line=(sp,t)=>({speaker:sp,dialogue:t,shout:'NONE',gauge:1});
const p1={facts:['새벽에 문자를 보냈다'],script:Array.from({length:7},(_, i)=>line(['JUDGE','PROSECUTOR','LAWYER'][i%3],'새벽에 문자를 보냈다고 적으셨지요. 이건 정말 큰 문제입니다. 그렇게 생각합니다.')),question:'그 순간 왜 멈추지 않으셨습니까?'};
let calls=[];
const mk=(fn)=>({AI:{run:async(m,r)=>{calls.push([m,r]);return fn(m,r,calls.length)}}});
const call=async(env,body,origin='https://hoya100.github.io',m='POST')=>{const r=await W.fetch(new Request('https://x.workers.dev/',{method:m,headers:{Origin:origin,'CF-Connecting-IP':'1.1.1.'+Math.floor(Math.random()*250)},body:m==='POST'?JSON.stringify(body):undefined}),env);return [r.status,await r.json().catch(()=>null),r.headers.get('Access-Control-Allow-Origin')]};
// 1 정상(코드블록+think 섞임)
let [s,d]=await call(mk(()=>({response:'<think>음</think>```json\n'+JSON.stringify(p1)+'\n```'})),{kind:'p1',ctx:{name:'가',history:'새벽에 문자를 보냈다'}});
ok(s===200&&d.question,'p1 코드블록/think 제거 파싱');
{calls=[];await call(mk((m)=>m.includes('mistral')?{response:'x'}:{response:JSON.stringify(p1)}),{kind:'p1',ctx:{name:'가',history:'x',model:'@cf/qwen/qwen3-30b-a3b-fp8'}});const q=calls[0];ok(q&&q[0].includes('qwen3')&&q[1].chat_template_kwargs&&q[1].messages[1].content.includes('/no_think')&&calls.length===1,'모델 지정(시험용) + qwen3 think 끄기');}
// 2 첫 모델 형식 불량 → 다음 모델
calls=[];[s,d]=await call(mk((m)=>m.includes('mistral')?{response:'죄송합니다'}:{response:JSON.stringify(p1)}),{kind:'p1',ctx:{name:'가',history:'x'}});
ok(s===200&&calls.some(c=>c[0].includes('gemma-4')),'모델 폴백(→gemma-4): 호출 '+calls.map(c=>c[0].split('/').pop()).join(','));
// 3 한도 오류 → 다음 모델로 즉시
calls=[];[s,d]=await call(mk((m)=>{if(m.includes('mistral'))throw new Error('3036: you have used up your daily free allocation of 10,000 neurons');return {response:JSON.stringify(p1)}}),{kind:'p1',ctx:{name:'가',history:'x'}});
ok(s===200&&calls.length===2,'한도 오류 시 재시도 없이 다음 모델 (호출 '+calls.length+')');
// 4 전부 실패 → 502
calls=[];[s,d]=await call(mk(()=>{throw new Error('boom')}),{kind:'p1',ctx:{name:'가',history:'x'}});
ok(s===502&&d.error==='ai_failed','전부 실패 → 502');
// 5 OpenAI형 응답
[s,d]=await call(mk(()=>({choices:[{message:{content:JSON.stringify(p1)}}]})),{kind:'p1',ctx:{name:'가',history:'x'}});ok(s===200,'choices 형식 응답');
// 6 이미 객체로 온 response
[s,d]=await call(mk(()=>({response:p1})),{kind:'p1',ctx:{name:'가',history:'x'}});ok(s===200,'response 가 객체');
// 7 p2/verdict 프롬프트 내용
const p2={script:Array.from({length:6},(_, i)=>line('LAWYER','변명을 아주 멋지게 포장해 드리겠습니다. 걱정 마세요.')),final_question:{speaker:'PROSECUTOR',text:'그럼 왜 세 번이나 보냈습니까?'},defense_quality:44};
calls=[];[s,d]=await call(mk(()=>({response:JSON.stringify(p2)})),{kind:'p2',ctx:{name:'가',history:'새벽 문자',facts:['새벽 문자'],tr1:[{s:'JUDGE',t:'개정합니다'}],ex1:'실수였어요',stance:'bold'}});
const u=calls[0][1].messages[1].content;ok(s===200&&u.includes('[확정 사실]')&&u.includes('서판결: 개정합니다')&&u.includes('뻔뻔하게'),'p2 사용자 프롬프트에 사실·대화·변명·태도 포함');
const v={defense_score:55,ruling:'MITIGATED',contradiction:false,last_stand_score:null,verdict_title:'제목',script:[line('JUDGE','이제 판결을 선고하겠습니다. 졸립니다.'),line('JUDGE','퇴근이 급해서 요점만 말합니다.')],summary_card:{crime_summary:'새벽 문자 급발진죄',final_sentence:'반성문 3장',badge:'🏅 아슬아슬'}};
calls=[];[s,d]=await call(mk(()=>({response:JSON.stringify(v)})),{kind:'verdict',ctx:{name:'가',history:'x',facts:['a'],tr1:[],tr2:[],ex1:'a',ex2:'b',ls_text:'최후의 한마디',timeout2:true}});
ok(s===200&&calls[0][1].messages[1].content.includes('[최후의 변론]')&&calls[0][1].messages[0].content.includes('판결 번호'),'verdict 프롬프트');
// 7-b 빠른 변명(suggest)
const sg={options:[{stance:'bold',text:'네, 보냈습니다. 그런데 새벽 두 시의 진심은 원래 낮에는 못 보내는 법이죠.'},{stance:'tears',text:'…솔직히 보내고 나서 이불을 세 번이나 걷어찼습니다. 정말 부끄러웠어요.'},{stance:'logic',text:'적으신 대로 문자를 보낸 건 사실이지만, 바로 지웠다는 점을 먼저 봐 주세요.'}]};
calls=[];[s,d]=await call(mk(()=>({response:JSON.stringify(sg)})),{kind:'suggest',ctx:{name:'가',history:'새벽에 문자를 보냈다',facts:['새벽에 문자를 보냈다'],question:'왜 보냈습니까?'}});
ok(s===200&&d.options&&d.options.length===3&&calls[0][1].messages[1].content.includes('[검사의 질문]'),'suggest 3개 반환');
// 8 보안
[s]=await call(mk(()=>({})),{kind:'p1',ctx:{history:'x'}},'https://evil.com');ok(s===403,'다른 출처 403');
[s]=await call(mk(()=>({})),{kind:'p1',ctx:{history:'x'}},'capacitor://localhost');ok(s!==403,'안드로이드 앱 출처 허용');
[s]=await call(mk(()=>({})),{kind:'p1',ctx:{history:'x'}},'http://localhost:8080');ok(s!==403,'로컬 테스트 허용');
[s]=await call(mk(()=>({})),{kind:'zzz',ctx:{history:'x'}});ok(s===400,'잘못된 kind 400');
[s]=await call(mk(()=>({})),{kind:'p1',ctx:{history:'  '}});ok(s===400,'빈 원문 400');
[s]=await call(mk(()=>({})),{kind:'p1',ctx:{history:'x'.repeat(13000)}});ok(s===413,'과대 요청 413');
[s,d]=await call(mk(()=>({})),null,'https://hoya100.github.io','GET');ok(s===200&&d.ok,'GET 상태 확인');
[s,d]=await call(mk(()=>({})),{kind:'ping',ctx:{}});ok(s===200&&d.ok,'ping');
// 9 속도제한
const env=mk(()=>({response:JSON.stringify(p1)}));let last;for(let i=0;i<22;i++){const r=await W.fetch(new Request('https://x/',{method:'POST',headers:{Origin:'https://hoya100.github.io','CF-Connecting-IP':'9.9.9.9'},body:JSON.stringify({kind:'p1',ctx:{history:'x'}})}),env);last=r.status}
ok(last===429,'속도제한 429');
// 10 반말 변호사 → 재시도
calls=[];let n=0;const bad=JSON.parse(JSON.stringify(p1));bad.script[2]=line('LAWYER','그건 너무 심한 거 아니야.');
[s,d]=await call(mk(()=>({response:JSON.stringify(n++===0?bad:p1)})),{kind:'p1',ctx:{name:'가',history:'x'}});ok(s===200&&calls.length===2&&!JSON.stringify(d).includes('아니야'),'변호사 반말 감지 시 재생성');
// 11 외국 글자 섞이면 재시도, 두 번째에 깨끗하면 통과
calls=[];n=0;const dirty=JSON.parse(JSON.stringify(p1));dirty.script[1].dialogue='이ブル킥 사건은 정말 중대합니다. 그렇게 생각합니다.';
[s,d]=await call(mk(()=>({response:JSON.stringify(n++===0?dirty:p1)})),{kind:'p1',ctx:{name:'가',history:'x'}});ok(s===200&&calls.length===2&&!JSON.stringify(d).includes('ブ'),'일본어 섞임 → 재생성');
// 12 gpt-oss output[] 형식 / reasoning 속 JSON
[s,d]=await call(mk(()=>({output:[{type:'reasoning',content:[{text:'생각'}]},{type:'message',content:[{type:'output_text',text:JSON.stringify(p1)}]}]})),{kind:'p1',ctx:{name:'가',history:'x',model:'@cf/openai/gpt-oss-120b'}});ok(s===200,'output[] 응답 해석');
[s,d]=await call(mk(()=>({choices:[{message:{content:null,reasoning_content:'먼저 생각... '+JSON.stringify(p1)}}]})),{kind:'p1',ctx:{name:'가',history:'x',model:'@cf/zai-org/glm-4.7-flash'}});ok(s===200,'본문이 비면 reasoning 에서 JSON 찾기');
// 13 옵션 거절 시 옵션 빼고 재호출
calls=[];[s,d]=await call(mk((m,r)=>{if(r.chat_template_kwargs||r.max_completion_tokens)throw new Error('5006: invalid input chat_template_kwargs');return {response:JSON.stringify(p1)}}),{kind:'p1',ctx:{name:'가',history:'x',model:'@cf/google/gemma-4-26b-a4b-it'}});ok(s===200&&calls.length===2,'옵션 거절 시 옵션 없이 재시도');
// 14 폐기/접근불가 모델은 즉시 다음
calls=[];[s,d]=await call(mk((m)=>{if(m.includes('mistral'))throw new Error('5028: deprecated');return {response:JSON.stringify(p1)}}),{kind:'p1',ctx:{name:'가',history:'x'}});ok(s===200&&calls.length===2,'폐기 모델 1회만 시도 후 다음');
// 15 퇴근 반복 → 재생성
calls=[];n=0;const rep=JSON.parse(JSON.stringify(p1));rep.script[0].dialogue='퇴근이 급합니다. 그렇게 생각합니다 정말로요.';rep.script[3].dialogue='퇴근 시간이 걱정입니다. 정말 그렇습니다요.';
[s,d]=await call(mk(()=>({response:JSON.stringify(n++===0?rep:p1)})),{kind:'p1',ctx:{name:'가',history:'x'}});ok(s===200&&calls.length===2,'퇴근 반복 시 재생성');
// 11 앱 정규화기와 호환
console.log(fails?('실패 '+fails):'전부 통과');process.exit(fails?1:0);
