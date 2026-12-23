const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+process.cwd()+'/musaned.html');await p.waitForSelector('form');
async function login(n){await p.evaluate(()=>{});if(await p.$('[data-act=logout]')){await p.click('[data-act=logout]');await p.click('[data-act=logout2]')}await p.fill('[name=emp]',n);await p.fill('[name=pw]','Pass@123');await p.click('form .btn');await p.waitForSelector('.top')}
const go=async v=>{await p.click(`.nav [data-v=${v}]`)};
// school ticket
await login('1004');await p.click('.qa');
await p.fill('[name=brand]','HP');await p.fill('[name=model]','X1');await p.fill('[name=serial]','SN1');await p.fill('[name=problem]','لا يعمل');await p.click('form .btn');
await p.waitForSelector('.steps');const id=(await p.textContent('h1')).trim();console.log('ticket',id);
for (const br of ['A','B','C','D']){
 if(br!=='A'){await login('1004');await go('new');await p.fill('[name=brand]','HP');await p.fill('[name=model]','X1');await p.fill('[name=serial]','SN'+br);await p.fill('[name=problem]','x');await p.click('form .btn');await p.waitForSelector('.steps')}
 const tid=(await p.textContent('h1')).trim();
 await login('1002');await go('tickets');await p.click(`[data-id="${tid}"]`);await p.click('[data-act=refer]');
 await login('1006');await go('tickets');await p.click(`[data-id="${tid}"]`);await p.fill('[name=by]','س');await p.fill('[name=cond]','سليم');await p.click('form .btn');await p.waitForSelector('.lbl svg');
 await p.fill('[name=text]','تشخيص');await p.selectOption('#branch',br);
 if(br==='B')await p.fill('[name=items]','لوحة أم');
 if(br==='D'){for(const i of [0,1,2])await p.check('#cr'+i)}
 await p.click('form[data-form=diag] .btn');await p.waitForTimeout(100);
 console.log(br,await p.$$eval('.tag',e=>e.slice(0,1).map(x=>x.textContent)));
 if(br==='A'||br==='B'||br==='C'){
  if(br==='B'){await login('1007');await go('parts');await p.click('[data-act=pstat]');await p.click('[data-act=pstat]');await login('1006');await go('tickets');await p.click(`[data-id="${tid}"]`);await p.click('[data-act=resume]');await p.fill('[name=text]','تم');await p.selectOption('#branch','A');await p.click('form[data-form=diag] .btn')}
  if(br==='C'){await login('1009');await go('vendors');await p.click(`[data-id="${tid}"]`);await p.click('[data-act=vendorback]');await login('1006');await go('tickets');await p.click(`[data-id="${tid}"]`);await p.fill('[name=text]','تم');await p.selectOption('#branch','A');await p.click('form[data-form=diag] .btn')}
  await p.fill('[name=rcv]','مستلم');const c=await p.$('#sig');const bb=await c.boundingBox();await p.mouse.move(bb.x+20,bb.y+30);await p.mouse.down();await p.mouse.move(bb.x+120,bb.y+80,{steps:5});await p.mouse.up();
  await p.click('form[data-form=checkout] .btn.ok');await p.waitForSelector('img[alt=التوقيع]');console.log(br,'closed',await p.$$eval('.tag',e=>e[0].textContent));
 } else {await login('1008');await go('stores');await p.click('[data-act=dispose]');console.log('D stores',await p.textContent('table'))}
}
// overflow + shot
const ow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);console.log('overflow',ow);
await login('1002');await go('reports');await p.screenshot({path:'r.png'});
await login('1004');await p.screenshot({path:'h.png'});
// OTP
await p.click('[data-act=logout]');await p.click('[data-act=logout2]');await p.click('[data-act=forgot]');await p.fill('[name=emp]','1004');await p.click('form .btn');const code=(await p.textContent('.sms b'));await p.fill('[name=code]',code);await p.fill('[name=np]','Newpass99');await p.click('form .btn');
await p.fill('[name=emp]','1004');await p.fill('[name=pw]','Newpass99');await p.click('form .btn');await p.waitForSelector('.top');console.log('otp reset ok');
console.log('errors',errs);await b.close()})();
