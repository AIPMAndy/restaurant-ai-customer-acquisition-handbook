(() => {
  'use strict';
  const start = document.querySelector('#first-task');
  if (!start) return;
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const meta = document.documentElement;
  const languageKey = 'restaurant-ai-customer-acquisition-handbook/locale';
  const query = new URLSearchParams(location.search);
  const valid = value => ['zh','en'].includes(value) && value;
  let saved;
  try { saved = localStorage.getItem(languageKey); } catch {}
  const preferred = (navigator.languages || [navigator.language]).find(s => /^(en|zh)\b/i.test(s));
  let lang = valid(query.get('lang')) || valid(saved) || (/^zh/i.test(preferred || navigator.language) ? 'zh' : 'en');
  const say = (cn,en) => lang === 'en' ? en : cn;
  const menu = one('.deck-menu');
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', e => {
    if(!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('focusin', e => { if(!menu.contains(e.target)) menu.open = false; });
  let timer = 0;
  function tell(message) {
    const el = one('#deck-toast');
    el.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { el.textContent = ''; },3200);
  }
  async function copy(value, success) {
    try { await navigator.clipboard.writeText(value); tell(success); return true; }
    catch {
      const modal = one('#deck-copy'), input = modal.querySelector('textarea');
      input.value = value;
      if (!modal.showModal) { window.prompt(say('请手动复制','Copy manually'),value); return; }
      modal.showModal();
      input.focus(); input.select();
    }
  }
  one('[data-copy-id]')?.addEventListener('click',() => copy('AIPMAndy',say('已复制微信号 AIPMAndy','WeChat ID copied · AIPMAndy')));
  const choices = all('[data-pick]');
  const options = ['noodles','cafe','dinein','local'];
  let position = Math.max(0,options.indexOf(query.get('menu')));
  function choose(index) {
    position = index;
    start.dataset.step = index;
    choices.forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
    all('[data-panel]').forEach(n => n.hidden = Number(n.dataset.panel) !== index);
    paint();
  }
  choices.forEach((el,i) => el.addEventListener('click',() => choose(i)));
  function publicLink(){
    const target = new URL(one('link[rel="canonical"]').href);
    target.searchParams.set('lang',lang);
    target.searchParams.set('via','share');
    if(options[position]) target.searchParams.set('menu',options[position]);

    return target.toString();
  }
  all('[data-share]').forEach(btn => btn.addEventListener('click',() => copy(publicLink(),say('分享链接已复制','Share link copied'))));
  const localized = ['餐饮 AI 获客 · 到店、核销与单笔利润','Restaurant marketing · Visits, redemptions and margins'];
  function language(){
    meta.lang = say('zh-CN','en');
    document.title = localized[Number(lang==='en')];
    one('meta[name="description"]').content = say('为快餐、饮品、聚餐和社区门店选一项今日行动，用利润工具和到店核销记录检验效果。附 26 章教程与 30 天计划。','Pick a task for your restaurant, check meal costs and track visits and voucher redemptions.');
    one('[data-language]').setAttribute('aria-label',say('EN · Switch to English','中文 · 切换至中文'));
    all('[data-english]').forEach(n => {
      if(!n.dataset.chinese) n.dataset.chinese=n.textContent;
      n.textContent = say(n.dataset.chinese,n.dataset.english);
    });
    all('[data-en-placeholder]').forEach(n => {
      if(!n.dataset.zhPlaceholder) n.dataset.zhPlaceholder = n.placeholder;
      n.placeholder = say(n.dataset.zhPlaceholder,n.dataset.enPlaceholder);
    });
    choose(position);
  }
  one('[data-language]').addEventListener('click',() => {
    lang = say('en','zh');
    try { localStorage.setItem(languageKey,lang); } catch {}
    if(query.has('lang') && location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('lang',lang); history.replaceState(history.state,'',url);
    }
    language();
  });
  function paint() { one('#rs-code').textContent = '0'+(position+1); }
  language();
  // Entries and draft text live in this page only. Event names carry no input values.
  function installWorksheet(config) {
    const panel=one('#worksheet');
    if(!panel)return;
    const by=id=>one('#wk-'+id);
    const inputs=all('#wk-form input');
    const text=v=>Array.isArray(v)?say(...v):v;
    const example=()=>config.example.map(text);
    const form=by('form'), request=by('ask');
    const source=query.get('via')==='share'?'share':!document.referrer?'direct':document.referrer.startsWith(location.origin+'/')?'internal':'referral';
    const events=Object.create(null);
    function record(action){
      events[action]=(events[action]||0)+1;
      panel.dispatchEvent(new CustomEvent('freekit:activity',{bubbles:true,detail:{source,action,count:events[action],tool:config.code}}));
    }
    const invalidLink=query.has('exercise')&&query.get('exercise')!=='1';
    let current=position;
    let usedExample=false, complete=false, changed=false, resultText='';
    const drafts=new Map();
    const labels=()=>Array.isArray(config.form[0][0])?config.form[position]:config.form;
    const label=()=>config.sections?text(config.sections[position]):
      choices[position]?.innerText.replace(/^\d+\s*/,'').trim()||say('单笔成本','Unit costs');
    const choice=()=>text(config.steps[position]);
    const trimValues=()=>inputs.map(input=>input.value.trim());
    function clearError(where){
      by(where===request?'ask-error':'error').textContent='';
      where.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
    }
    function error(where,input,message){
      by(where===request?'ask-error':'error').textContent=message;
      input.setAttribute('aria-invalid','true');input.focus();
    }
    function check(){
      clearError(form);
      const vals=trimValues();
      for(let n=0;n<vals.length;n++){
        const raw=vals[n], name=text(labels()[n]), kind=inputs[n].inputMode;
        if(!raw)return error(form,inputs[n],say('请填写「'+name+'」。','Enter a value for “'+name+'”.'));
        if(kind==='numeric'&&(!/^\d{1,9}$/.test(raw)||(!n&&Number(raw)===0)))
          return error(form,inputs[n],say(n?'请输入不超过九位的非负整数。':'样本数须为大于零的整数，最多九位。',n?'Use zero or a positive whole number, up to nine digits.':'Use a positive sample size, up to nine digits.'));
        if(kind==='decimal'&&(!/^\d{1,8}(?:\.\d{1,2})?$/.test(raw)||((!n||config.operation==='orders')&&Number(raw)===0)))
          return error(form,inputs[n],say('请检查「'+name+'」。金额最多八位整数、两位小数，售价和单笔贡献须为正。','Check “'+name+'”. Use up to eight digits and two decimals. Sale price and contribution must be positive.'));
        if(kind==='text'&&raw.length<2)
          return error(form,inputs[n],say('请把「'+name+'」写得更具体。','Add a little detail to “'+name+'”.'));
      }
      if(config.operation==='rate'&&Number(vals[1])>Number(vals[0]))
        return error(form,inputs[1],say('第二项应是第一项的子集，不能超过总数。','The second count cannot exceed the first.'));
      return true;
    }
    function outcome(values){
      const [a,b,c]=values, next=choice();
      const spend=Math.round(Number(a)*100), unit=Math.round(Number(b)*100);
      const count=Math.ceil(spend/unit);
      return [count+say(' 笔新增订单',count===1?' extra order':' extra orders'),
        say('¥'+a+' ÷ ¥'+b+'，不足一单向上取整。','CNY '+a+' ÷ CNY '+b+', rounded up to whole orders.'),
        [say('做到这个单量，扣除活动费后剩余 ¥','At that volume the promotion leaves CNY ')+((count*unit-spend)/100).toFixed(2)+say('，未扣门店固定成本。',' before store overhead.'),next]];
    }
    function draw(){
      const vals=complete?trimValues():example();
      const [headline,basis,items]=outcome(vals);
      const kind=complete&&!usedExample?say('本次结果','Your result'):say('教学示例','Worked example');
      by('label').textContent=kind;
      by('head').textContent=headline;
      by('basis').textContent=basis;

      by('list').replaceChildren(...items.map(item=>{
        const li=document.createElement('li');li.textContent=item;return li;
      }));
      by('feedback').textContent=changed?say('输入已改变。重新提交前显示示例。','Inputs changed. Showing the example until you submit again.'):'';
      resultText=[text(config.title),kind+' · '+label(),headline,basis,...items.map((s,i)=>(i+1)+'. '+s),'',say('练习来源','Exercise')+' · '+one('link[rel="canonical"]').href].join('\n');
    }
    function refresh(){
      clearError(form);clearError(request);
      if(current!==position){
        drafts.set(current,{values:trimValues(),usedExample,complete,changed});
        const old=drafts.get(position);current=position;
        usedExample=!!old?.usedExample;complete=!!old?.complete;changed=!!old?.changed;
        inputs.forEach((input,n)=>input.value=old?.values[n]||'');
        resetPreview();
      }
      labels().forEach((name,i)=>{
        by('label-'+i).textContent=text(name);
        inputs[i].placeholder=say('例如，','e.g. ')+example()[i];
        if(usedExample)inputs[i].value=example()[i];
      });
      by('goal').placeholder=text(config.ask);
      by('choice').textContent=label();
      if(query.has('exercise')){
        by('received').hidden=false;
        by('received').textContent=invalidLink?say('这个版本的链接无法识别。可以从当前示例开始。','Unknown link version. Start with the current example.'):
          say('你打开的是公开练习。用下方示例试一次，或直接填自己的信息。','This is a shared exercise. Try the example or use your own inputs.');
      }
      draw();
      if(!by('preview').hidden)draft();
      one('#deck-toast').textContent='';
      const description=one('meta[name="description"]').content;
      const title=document.title;
      for(const [key,value]of Object.entries({'og:title':title,'og:description':description,'og:locale':say('zh_CN','en_US'),'twitter:title':title,'twitter:description':description})){
        const tag=one('meta[property="'+key+'"],meta[name="'+key+'"]');
        if(tag)tag.content=value;
      }
    }
    function show(){
      draw();
      const output=by('output');
      output.focus({preventScroll:true});
      if(output.getBoundingClientRect().bottom>innerHeight-30||output.getBoundingClientRect().top<85)
        output.scrollIntoView({block:'start'});
    }
    form.addEventListener('input',()=>{
      clearError(form);usedExample=false;changed=changed||complete;complete=false;draw();
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!check())return;
      complete=true;changed=false;show();
      record(usedExample?'example':'activation');
      if(!usedExample&&source==='share')record('share_activation');
    });
    by('example').addEventListener('click',()=>{
      clearError(form);
      inputs.forEach((input,i)=>input.value=example()[i]);
      usedExample=true;complete=true;changed=false;show();record('example');
    });
    by('copy').addEventListener('click',async()=>{
      if(await copy(resultText,say('结果已复制','Result copied')))record('result_copy');
    });
    by('download').addEventListener('click',()=>{
      const a=document.createElement('a');
      const file=new Blob(['\uFEFF',resultText],{type:'text/plain;charset=utf-8'});
      const url=URL.createObjectURL(file);
      a.href=url;a.download=languageKey.split('/')[0]+'-exercise.txt';
      a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
      by('feedback').textContent=say('已请求下载。请查看浏览器下载列表。','Download requested. Check your browser downloads.');
      record('result_download_request');
    });
    by('share').addEventListener('click',async()=>{
      const url=new URL(publicLink());
      url.searchParams.set('via','share');
      url.searchParams.set('exercise','1');
      url.hash='worksheet';
      if(await copy(url.href,say('已复制练习链接，未附带输入内容','Exercise link copied without your entries')))record('exercise_link_copied');
    });
    function resetPreview(){
      clearError(request);by('preview').hidden=true;by('text').value='';
    }
    function draft(){
      const time=by('time').selectedOptions[0].textContent.trim();
      by('text').value=[
        say('Andy 你好，我想咨询','Hi Andy, I’d like to discuss ')+text(config.subject)+' · '+label(),
        say('希望解决的问题','My goal')+' — '+by('goal').value.trim(),
        say('希望开始的时间','Preferred start')+' — '+time,
        say('想先确认适合的服务、交付内容、时间与费用。','Could we confirm the scope, deliverables, timing and fees?'),
        say('练习来源','Exercise')+' · '+one('link[rel="canonical"]').href
      ].join('\n');
      by('text').scrollTop=0;
    }
    request.addEventListener('input',resetPreview);
    request.addEventListener('submit',e=>{
      e.preventDefault();resetPreview();
      if(by('goal').value.trim().length<4)
        return error(request,by('goal'),say('请用一句话写下希望解决的问题。','Describe the specific problem in one sentence.'));
      if(!by('time').value)
        return error(request,by('time'),say('请选择希望开始的时间。','Choose a preferred start time.'));
      draft();by('preview').hidden=false;by('text').focus();by('text').setSelectionRange(0,0);by('text').scrollTop=0;record('brief_ready');
    });
    by('copy-request').addEventListener('click',async()=>{
      if(await copy(by('text').value,say('摘要已复制，尚未发送','Request copied, not sent')))record('brief_copied');
    });
    by('copy-id').addEventListener('click',async()=>{
      if(await copy('AIPMAndy',say('微信号已复制','WeChat ID copied')))record('contact_copy');
    });
    by('offer').addEventListener('click',()=>record('service_open'));
    by('service').addEventListener('toggle',()=>{if(by('service').open)record('consult_interest')});
    one('[data-language]').addEventListener('click',refresh);
    new MutationObserver(()=>{if(current!==position)refresh();}).observe(start,{attributes:true,attributeFilter:['data-step']});
    refresh();record('visit');
    if(source==='share')record('share_open');
  }
  installWorksheet({
  "code": "TICKET / BREAK-EVEN",
  "title": [
    "要多卖几单才能收回活动费？",
    "How many extra orders cover the promotion?"
  ],
  "operation": "orders",
  "form": [
    [
      "活动固定投入（元）",
      "Fixed campaign cost (CNY)"
    ],
    [
      "每笔新增订单贡献（元）",
      "Contribution per extra order (CNY)"
    ]
  ],
  "example": [
    "120",
    "18"
  ],
  "subject": [
    "餐饮活动复盘",
    "Restaurant campaign review"
  ],
  "ask": [
    "例如，如何分清自然到店和活动新增",
    "How can I distinguish extra visits from regulars?"
  ],
  "steps": [
    [
      "午市结束后，用同一工作日的常态订单作对照。",
      "Compare lunch orders with the same weekday before promotion."
    ],
    [
      "把饮品与加购分开记，核对折扣后的单笔贡献。",
      "Separate drinks from add-ons and check contribution after discounts."
    ],
    [
      "按实收账单核对每桌贡献，别把订位直接算成订单。",
      "Use paid table bills. A booking alone is not an order."
    ],
    [
      "按核销记录核对新增订单，剔除退款和重复领取。",
      "Check redemptions against paid orders, excluding refunds and duplicates."
    ]
  ],
  "sections": null
});

})();

// Original evidence, customer disclosures and source documents stay in Chinese.
(() => {
  const strings = new Map(Object.entries({
  "四条门店实战路线": "Choose a route for your business",
  "🍜 快餐粉面": "Quick service",
  "午餐场景、出餐速度、位置可见性。": "Make lunch portions, speed and directions clear.",
  "从门店页开始": "Check your listing",
  "☕ 茶饮咖啡": "Cafés",
  "真实 SKU、内容试拍和自然复购。": "Photograph real items and test repeat visits.",
  "从手机拍摄开始": "Start filming",
  "🥘 火锅正餐": "Group dining",
  "订座、多人团购、评价与到店核销。": "Bookings, bundles, reviews and redemptions.",
  "从团购闭环开始": "Check your offer",
  "🏘️ 社区小店": "Neighborhood restaurants",
  "搜索地图、邻里信任和老客服务。": "Maps, trust and returning guests.",
  "从附近搜索开始": "Check nearby search",
  "打烊后核对四件事": "Four closing checks",
  "① 被找到": "1. Discovery",
  "地图、真实照片与高频顾客问题。": "Directions, photos and frequent questions.",
  "② 愿意来": "2. Intent",
  "真实内容、评价与清晰套餐。": "Accurate posts, reviews and meal sets.",
  "③ 能成交": "3. Sales",
  "接待、核销、体验、单单贡献。": "Service, redemptions and contribution.",
  "④ 会复购": "4. Repeat visits",
  "回访同意、产品反馈与复盘。": "Follow-up permission and feedback.",
  "门店手册 · 26 章": "Restaurant handbook · 26 lessons",
  "所有案例中未标明有原始凭证的经营数据均为教学演练，不代表实际业绩。": "Figures without original records are teaching examples. Source chapters and downloads are in Chinese.",
  "下载47页离线版PDF（含来源与模板）": "Download the 47-page PDF",
  "AI 酋长 Andy · 星觉科技": "Andy · Xingjue",
  "个人官网": "Personal site",
  "咨询合作": "Consulting",
  "企业官网": "Company site",
  "复制微信 AIPMAndy": "Copy WeChat ID AIPMAndy",
  "先定义获客，而不是只盯播放量": "Define what counts as a customer",
  "用30分钟找到周边顾客的真实需求": "Review nearby competition",
  "一句话说明‘为什么来这家’": "Explain why to visit",
  "先算一单到底能留下多少钱": "Calculate contribution per order",
  "只选一个主平台做第一轮验证": "Choose one platform",
  "美团/点评门店页的第一周改造": "Update Meituan and Dianping",
  "抖音来客：从团购上架到核销闭环": "Design a Douyin voucher",
  "小红书：用真实选店场景写笔记": "Write a local dining post",
  "视频号与微信：把老客服务做好": "Stay in touch on WeChat",
  "手机拍10条真正能带来选店意愿的内容": "Film ten useful clips",
  "老板/厨师口播：把可信任做成内容": "Give the chef a short script",
  "套餐标题与封面的一题三测": "Test a menu title and photo",
  "真实评价如何积累、处理和转化": "Invite genuine reviews",
  "员工端：让流量来到店里也接得住": "Train staff for first visits",
  "到店团购券与复购券怎么设计": "Compare vouchers and loyalty offers",
  "合作达人与探店：先签清楚再给钱": "Plan a creator visit",
  "搜索与地图入口：附近用户想来时找得到": "Verify nearby search and maps",
  "低预算推广怎么做：先验证再花钱": "Test promotion on a small budget",
  "让顾客愿意回来，而不是天天群发优惠": "Give diners a reason to return",
  "AI客服与预订：哪些可以自动，哪些必须人工": "Use AI for reservations",
  "建立‘内容—问询—核销—贡献’周报": "Track visits and redemptions",
  "开店前7天极简启动路线": "Launch in seven days",
  "30天行动路线：每周只有一个重点": "Follow the 30-day plan",
  "90天从单店到多店的复制条件": "Evaluate expansion after 90 days",
  "餐饮宣传、AI生成与隐私的八条底线": "Check claims and rights",
  "如果你是一家餐饮店主：从今天开始的三件事": "Review your next decision",
  "开始学习 ↗": "Read lesson ↗",
  "打开保姆级步骤": "Read the lesson",
  "复制微信号": "Copy ID",
  "公司官网": "Company",
  "微信": "WeChat",
  "个人微信：": "WeChat",
  "作者：AI 酋长 Andy": "By Andy",
  "咨询服务": "Consulting",
  "访问个人官网 ↗": "Personal site ↗",
  "访问星觉科技官网 ↗": "Company site ↗",
  "已复制 ✓": "Copied · 已复制 ✓",
  "标记完成": "Mark complete",
  "不可达到": "Not reachable",
  "已保存到当前浏览器。": "Saved in this browser.",
  "按当前假设每单广告后贡献": "Contribution after advertising",
  "当前假设下每单亏损": "Loss per order",
  "当前假设下每单刚好不亏": "Break-even",
  "这一组假设的单笔贡献为正；下一步核对收款、交付、退货和真实订单成本。": "Positive contribution. Check payment, delivery and returns against actual costs.",
  "当前成本结构不能达到你设定的每单目标利润。": "These costs exceed the target margin.",
  "广告获客费吃掉了贡献：先设损失上限，检查真实报价和渠道转化，不要扩大投放。": "Acquisition exceeds available margin. Check the quotes and actual conversion rate before scaling.",
  "广告前单笔贡献已经不为正：先调整售价、供货、物流或费用结构，广告不能修复负贡献。": "There is no contribution before ads. Review product and delivery costs first.",
  "已复制，可在微信搜索添加": "Search WeChat for this ID.",
  "已复制：AIPMAndy": "ID copied",
  "请手动复制微信号：AIPMAndy": "Select and copy AIPMAndy.",
  "复制失败，请手动复制": "Copy ID again",
  "已复制到剪贴板": "Copied to clipboard",
  "复制失败，请手动选择文本": "Select the text and copy it manually.",
  "复制失败，请手动选取：AIPMAndy": "Copy failed · 复制失败. Select and copy AIPMAndy.",
  "复制失败 · 重试": "Try again"
}));
  const previous = new WeakMap();
  const en = () => document.documentElement.lang === 'en';
  function renderText(node) {
    const value=node.nodeValue.trim();
    if (!value) return;
    if(!en()) {
      if(previous.has(node)) {
        node.nodeValue=previous.get(node);
        previous.delete(node);
      }
      return;
    }
    if (previous.has(node) || !/[\u3400-\u9fff]/.test(value)) return;
    const parent=node.parentElement;
    if(!parent || parent.closest('#worksheet,.deck,.deck-mast,#author-links :is(.lang-cn,.lang-en),#deck-toast,#deck-copy,script,style,textarea,pre,code,dialog')) return;
    let translation=strings.get(value);
    if(!translation) {
      const clean=value
        .replace(/^(\d+)\s*章$/,'$1 lessons').replace(/^第\s*(\d+)\s*章$/,'Lesson $1')
        .replace(/^已完成 (\d+ \/ 30) 天$/,'$1 complete').replace(/^(\d+ \/ \d+) (?:已完成|项已完成|项)$/,'$1 complete')
        .replace(/^(\d+\/\d+) (章|例|个)$/,'$1').replace(/^找到 (.+) 张操作卡$/,'$1 cards')
        .replace(/^(\d+) 单$/,'$1 orders').replace(/^([\d.-]+) 元$/,'CNY $1')
        .replace(/^CHAPTER (\d+).*$/,'Lesson $1').replace(/^CH (\d+) · .+$/,'Lesson $1')
        .replace(/^(\d\d-\d\d) \/ .+$/,'Task $1')
        .replace(/^DAY (\d+) \/ .+$/,'Day $1').replace(/^第 (\d+) 天/,'Day $1')
        .replace(/^(\d+)件样本开卖前预备现金.+$/,'Cash reserve for $1 units. Verify the quotes and payout schedule separately.')
        .replace(/(.+)｜第一步$/,(_,name)=>(strings.get(name)||name)+' · First step')
        .replace(/^(\d+) 个动作 · (\d+) 分钟$/,'$1 actions · $2 min');
      if(clean!==value) translation=clean;
    }
    if (!translation) return;
    if (parent.localName==='option'&&!parent.hasAttribute('value')) parent.value=parent.textContent;
    previous.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>translation);
  }
  function render(tree) {
    if(tree.nodeType===Node.TEXT_NODE){renderText(tree);return;}
    if(tree.nodeType!==Node.ELEMENT_NODE) return;
    const walker=document.createTreeWalker(tree,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) renderText(walker.currentNode);
  }
  function install() {
    document.querySelectorAll('[data-search]').forEach(a=>{
      const title=a.querySelector('h3')?.textContent;
      if(strings.has(title)) a.dataset.search+=' '+strings.get(title).toLowerCase();
    });
    const placeholders={};
    function refresh(){
      render(document.querySelector('main'));
      document.querySelectorAll('footer,aside.author-strip,#toast').forEach(render);
      for(const [key,label] of Object.entries(placeholders)) {
        const input=document.getElementById(key);
        if(!input)continue;
        if(!input.dataset.original)input.dataset.original=input.placeholder;
        input.placeholder=en()?label:input.dataset.original;
      }
    }
    refresh();
    document.querySelector('[data-language]').addEventListener('click',refresh);
    const watch = new MutationObserver(records=>{
      if(!en())return;
      records.forEach(record=>record.addedNodes.forEach(render));
    });
    const toast=document.getElementById('toast');
    if(toast) watch.observe(toast,{childList:true});
    watch.observe(document.querySelector('main'),{subtree:true,childList:true});
  }
  if(document.readyState==='complete') install();
  else window.addEventListener('DOMContentLoaded',install,{once:true});
})();
