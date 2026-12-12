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
    try { await navigator.clipboard.writeText(value); tell(success); }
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
    if(!parent || parent.closest('.deck,.deck-mast,#author-links :is(.lang-cn,.lang-en),#deck-toast,#deck-copy,script,style,textarea,pre,code,dialog')) return;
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
