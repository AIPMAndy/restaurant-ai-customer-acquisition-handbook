// Only used on tool pages. Keep form values, imported rows and downloaded data intact.
(() => {
  const key='restaurant-ai-customer-acquisition-handbook/locale';
  const root=document.documentElement;
  const shared=new URLSearchParams(location.search).get('lang');
  const valid=x=>x==='zh'||x==='en';
  let saved;
  try {saved=localStorage.getItem(key)} catch {}
  const device=(navigator.languages||[navigator.language]).find(x=>/^(en|zh)\b/i.test(x));
  let english=(valid(shared)?shared:valid(saved)?saved:/^zh/i.test(device||navigator.language)?'zh':'en')==='en';
  const originalTitle=document.title;
  const labels=new Map(Object.entries({
  "🍜 餐饮 AI 获客": "Restaurant Guide",
  "26章教程": "26 lessons",
  "门店路线": "Routes",
  "AI提示词": "AI prompts",
  "30天计划": "30-day plan",
  "利润工具": "Margins",
  "单单贡献计算器": "Contribution per order",
  "真实实收减去每单可变成本、平台费用、补贴、履约与获客支出。固定成本与税费需要另外核算。": "Subtract variable costs, fees, discounts, fulfillment and acquisition from the amount collected.",
  "六项金额必须逐一确认，最多两位小数。未知留空；只有确认无该成本时才填 0。金额按分计算，不自动估算缺失成本。": "Confirm all six amounts. Use up to two decimals. Enter zero only if there is no cost.",
  "顾客实际支付（元）": "Customer payment (CNY)",
  "食材/包装等可变成本（元）": "Food and packaging (CNY)",
  "平台费及佣金（元）": "Platform fees and commission (CNY)",
  "商家承担的优惠（元）": "Store-funded discount (CNY)",
  "新增履约成本（元）": "Extra fulfillment costs (CNY)",
  "单笔获客成本（元）": "Acquisition per order (CNY)",
  "每月固定成本（元，选填）": "Monthly fixed costs (optional, CNY)",
  "填入每月房租、固定人工等实际固定成本，估算需要多少笔同口径订单才能覆盖；不填不影响原有单单贡献计算。": "Include rent and fixed wages to estimate monthly break-even orders.",
  "单单贡献：待核算": "Contribution pending",
  "保本订单：请检查输入": "Check inputs for break-even",
  "请明确填写全部六项非负金额。": "Enter all six nonnegative amounts.",
  "导出测算 CSV": "Download CSV",
  "清空金额": "Clear amounts",
  "CSV 直接在本机生成，不上传账单。保本订单量只按每笔贡献不变进行教学估算，不含税费、单量波动或未填写的固定成本。可用于成本对账；此结果不包含固定成本、所得税等，不能视为净利润。": "The CSV is generated locally. Break-even uses the costs you provide.",
  "注意同一笔优惠或平台费不能重复扣减；若顾客实付已反映商家补贴，应避免再次扣除。此模型不是完整净利润表。": "Count each discount or fee only once. Check what is already included in customer payments.",
  "新增独立工具：": "Related tool ·",
  "到店核销漏斗核验": "Visit and redemption funnel",
  "，把活动触达、打开、实际到店、核销四步人数对齐，再导出同批次 CSV；不同于单单贡献计算，不能拿曝光次数冒充人数。": "for comparing reach, opens, visits and redemptions.",
  "AI 酋长 Andy · 星觉科技": "Andy · Xingjue Technology",
  "个人官网": "Personal website",
  "咨询合作": "Consulting",
  "企业官网": "Company website",
  "复制微信 AIPMAndy": "Copy WeChat ID AIPMAndy",
  "免费开源 · 真实经营 · 数据脱敏 · 不承诺收益": "Free and open source · Remove private data · Results vary",
  "隐私原则": "Privacy",
  "官方参考": "Sources",
  "AI 酋长 Andy": "Andy",
  "联系合作": "Contact",
  "实际金额；无则填0": "Amount or 0 if none",
  "例如 18000": "e.g. 18000",
  "填写实际人数": "Actual count",
  "同一批次": "Same cohort",
  "单单贡献": "Contribution",
  "核销漏斗": "Redemptions",
  "证据来源": "Evidence",
  "FREE TOOL / 门店经营验证": "FREE TOOL / RESTAURANT ANALYTICS",
  "播放量不是到店量。": "From reach to visits.",
  "把真正的核销算清楚。": "Count redemptions.",
  "用同一批次的去重人数，从触达到核销逐步对账。输入数据只保留在当前页面，CSV 由浏览器本地生成，不上传任何经营或顾客资料。": "Follow the same people through each stage. The browser processes the data locally without uploading it.",
  "01 / 输入同一批次真实数据": "01 / Enter one cohort",
  "仅填写同一活动、同一渠道和同一批次的去重人数。跨平台曝光次数、订单笔数和人数不能混算；缺少同口径数据时应留空，不要估算。": "Use unique people from one campaign and channel throughout. Leave unknowns blank. Avoid mixing impressions or order counts with people.",
  "统计开始日期": "Start date",
  "统计结束日期": "End date",
  "1. 实际触达的去重人数": "1. People reached",
  "2. 上一步中打开活动页的去重人数": "2. Of those, page visitors",
  "3. 上一步中实际到店的去重人数": "3. Of those, in-store visitors",
  "4. 上一步中完成核销的去重人数": "4. Of those, people who redeemed",
  "请先填写日期与四项实测人数。": "Enter dates and the four counts.",
  "导出核验 CSV": "Download CSV",
  "清空本次输入": "Clear inputs",
  "仅对可以匹配到同一批次、且上一环节确实包含下一环节的人数计算漏斗。否则请改为分别报告各项指标。": "Each group must be a subset of the previous one. Otherwise, report the metrics separately.",
  "02 / 观察性结果": "02 / Observed rates",
  "触达到核销": "Reach to redemption",
  "核销人数 ÷ 触达去重人数": "Redemptions ÷ people reached",
  "触达 → 打开": "Reach → opens",
  "打开 → 到店": "Opens → visits",
  "到店 → 核销": "Visits → redemptions",
  "填写真实数据后，才显示计算结果。": "Enter the data to see results.",
  "结果边界": "How to read the results",
  "这些只是该批次的观察比例，不能证明内容、广告或 AI 导致了成交；也不能直接代替订单数、GMV、利润或复购率。样本口径或归因不清时，先补证据。": "These ratios describe a single cohort. They cannot establish causation, profit, sales or repeat purchase rates.",
  "03 / 下一步怎么用": "03 / Next steps",
  "先用": "Use",
  "第21章「内容—问询—核销—贡献」周报方法": "Lesson 21 · Weekly review",
  "复盘，再用": "to review the funnel. Then check",
  "评估成本。平台规则请看": "for costs. See",
  "官方来源及历史核验边界": "platform references",
  "。PDF 为 2026-11-13 的历史出版版，": ". The PDF dated 2026-11-13",
  "不含本次新增网页工具": "excludes this newer tool",
  "仍可免费阅读原47页 PDF": "Open the free 47-page PDF",
  "工具页面发布：2026-11-20 · 作者：AI 酋长 Andy · 星觉科技。没有在页面中填写任何虚构客户、收入或成功率；真实数据由使用者自己输入核对。": "Released 2026-11-20 · Andy, Xingjue Technology. Use your own data.",
  "免费开源 · 原始数据留在本机 · 不承诺经营结果": "Free and open source · Local data · Results vary",
  "GitHub 源码": "GitHub",
  "官方来源": "Official sources",
  "每月固定成本必须是0至10亿元之间的有效金额（最多两位小数），或留空。": "Enter fixed costs between 0 and 1 billion CNY with up to two decimals, or leave blank.",
  "请明确填写全部六项非负金额（单项不超过10亿元，最多两位小数）；未知请留空，确认没有该成本才填0。": "Enter all six amounts from 0 to 1 billion CNY with up to two decimals. Use zero only for a confirmed zero cost.",
  "填写月固定成本可估算保本订单量。": "Enter monthly fixed costs to estimate break-even.",
  "单单贡献不大于0，无法通过增加同条件订单覆盖固定成本；负贡献订单即使固定成本为0也会扩大亏损。": "Contribution is zero or negative. Extra orders cannot cover fixed costs and may increase losses.",
  "月固定成本为0，无需额外订单覆盖固定成本；仍须核对单单贡献。": "Fixed costs are zero. Check contribution per order.",
  "请填写统计开始与结束日期。": "Enter both dates.",
  "结束日期不能早于开始日期。": "End date cannot be before start date.",
  "四项人数必须填写0至10亿之间的非负整数，空白和小数不可计算。": "Enter four whole counts from 0 to 1 billion.",
  "同一批次的人数必须逐步不增加；请检查是否将曝光次数、订单笔数或不同渠道的人数混算。": "Each step must contain no more people than the previous step. Check that the cohort is consistent.",
  "数据校验未通过，暂不输出比例。": "Check your inputs before comparing rates.",
  "触达人数为0，无法计算观察比例；请先核对数据来源。": "No people reached. Check the source before calculating rates.",
  "该批次记录已通过整数与包含关系检查；仅能说明观察比例，不能推断营销因果效果。": "Counts are consistent. Observed rates alone cannot establish cause and effect.",
  "已复制 ✓": "Copied ✓",
  "已复制到剪贴板": "Copied to clipboard",
  "复制失败 · 重试": "Try copying again",
  "复制失败，请手动选取：AIPMAndy": "Select and copy AIPMAndy."
}));
  const original=new WeakMap();
  function translate(s){
    if(labels.has(s))return labels.get(s);
    return s.replace(/^单单贡献：/,'Contribution per order · ').replace(/^按当前单单贡献估算，每月至少 ([\d,]+) 单可覆盖.+$/,'Break-even requires at least $1 orders per month before taxes.');
  }
  const actions=document.createElement('div');
  actions.className='tool-locale';
  const back=document.createElement('a'), toggle=document.createElement('button');
  toggle.type='button';
  back.href='index.html';
  actions.append(back,toggle);
  const main=document.querySelector('main');
  (main||document.body).before(actions);
  const css=document.createElement('style');
  css.textContent='.tool-locale{display:flex;justify-content:space-between;align-items:center;gap:8px;max-width:1120px;margin:0 auto;padding:5px clamp(16px,4vw,34px);font:600 15px/1.4 system-ui,sans-serif;color:#22344b}.tool-locale a,.tool-locale button{display:inline-flex;align-items:center;min-height:44px;font:inherit;color:#153e83}.tool-locale a{text-decoration:underline;text-underline-offset:4px}.tool-locale button{cursor:pointer;width:auto;background:#fff;border:1px solid #8191ab;border-radius:10px;padding:5px 15px;white-space:nowrap}.tool-locale :focus-visible{outline:3px solid #136edd;outline-offset:2px}html:lang(en) body{overflow-wrap:anywhere}html:lang(en) main :is(select,input,textarea){max-width:100%;min-width:0}html:lang(en) main :is(label,button){white-space:normal;line-height:1.45}';
  document.head.append(css);
  function localize(node){
    if(!english){
      if(original.has(node)){node.nodeValue=original.get(node);original.delete(node)}
      return;
    }
    if(original.has(node))return;
    const value=node.nodeValue.trim(), parent=node.parentElement;
    if(!value||!parent||!/[一-龥]/.test(value)||parent.closest('pre,script,style,code,textarea,.tool-locale,tbody,#serpTitle,#serpDesc'))return;
    const result=translate(value);
    if(!result||result===value)return;
    if(parent.localName==='option'&&!parent.hasAttribute('value'))parent.value=parent.textContent;
    original.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>result);
  }
  function render(el){
    if(el.nodeType===Node.TEXT_NODE)return localize(el);
    if(el.nodeType!==Node.ELEMENT_NODE)return;
    const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while(walk.nextNode())localize(walk.currentNode);
  }
  const attributes=[];
  for(const name of ['placeholder','aria-label']){
    document.querySelectorAll('['+name+']').forEach(el=>{
      const initial=el.getAttribute(name);
      if(labels.has(initial)) attributes.push(()=>el.setAttribute(name,english?labels.get(initial):initial));
    });
  }
  function apply(){
    root.lang=english?'en':'zh-CN';
    back.textContent=english?'← Handbook':'← 返回手册';
    toggle.textContent=english?'中文':'English';
    toggle.lang=english?'zh-CN':'en';
    back.href='index.html?lang='+(english?'en':'zh');
    render(document.body);
    attributes.forEach(f=>f());
    document.title=english?(document.querySelector('h1')?.innerText.trim()||'Handbook')+' · Andy':originalTitle;
  }
  toggle.addEventListener('click',()=>{
    english=!english;
    const lang=english?'en':'zh';
    try{localStorage.setItem(key,lang)}catch{}
    if(shared&&location.protocol!=='file:'){
      const url=new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(history.state,'',url);
    }
    apply();
  });
  apply();
  new MutationObserver(entries=>{
    if(english)entries.forEach(e=>e.addedNodes.forEach(render));
  }).observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll('#diagnosisForm,#quote-form').forEach(form=>{
    form.addEventListener('submit',()=>{
      const target=document.querySelector('#diagOutput,#quote-status');
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});}
    });
  });
})();
