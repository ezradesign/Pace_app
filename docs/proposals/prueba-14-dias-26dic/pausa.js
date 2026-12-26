module.exports=async(p)=>{await p.locator('[data-pace-activitybar-chip]:visible',{hasText:'Estira'}).first().click();await p.clock.runFor(1000);
await p.getByRole('heading',{name:'Escritorio express',exact:true}).filter({visible:true}).first().click();await p.clock.runFor(800);
const e=p.getByRole('button',{name:/^Empezar$/}).filter({visible:true});if(await e.count())await e.last().click();
const d=p.locator('[data-pace-session-done]');for(let s=0;s<500&&!(await d.count());s++){await p.clock.fastForward(1000);await p.waitForTimeout(8)}
await p.clock.runFor(2000)};
