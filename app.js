import {tools, notes, films, prompts} from './content.js'
import {icon} from './icons.js'

const $ = s => document.querySelector(s)
const app = $('#app'), nav = $('#nav'), finder = $('#finder'), query = $('#query')
const pages = {home:'首页', tools:'开源项目', notes:'创作手记', films:'短片与提示词', games:'游戏', all:'全部内容', about:'关于我'}
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ext = (url, label, cls='btn') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${label} ${icon('out')}</a>`
const jump = (id,label,cls='more') => `<a href="#${id}" class="${cls}">${esc(label)} ${icon('arrow')}</a>`
const heading = (glyph,text,link) => `<div class="section-head"><h2>${icon(glyph)}${text}</h2>${link||''}</div>`
const img = (src,alt,cls='') => `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`
const social = ext('https://github.com/beyond565976',icon('github')+' GitHub','soft')
const games = await fetch('./projects.json').then(r=>r.json()).catch(()=>null)
if (!games) {
  app.innerHTML='<p>作品目录未能加载，请检查网络并刷新页面。</p>'
  throw Error('projects.json unavailable')
}
const game = id => games.find(g=>g.id===id)
const cover = id => game(id).screenshots[0].src
const clips = films.map(([gameID,title,duration])=>({
  id:'watch-'+gameID, game:gameID, title:game(gameID).title.split(' · ').at(-1)+' · '+title, duration,
  desc:game(gameID).description, tag:'实机短片', group:'films', image:cover(gameID)
}))
const records=[
  ...tools.map(t=>({...t,group:'tools',title:t.name,question:t.title})),
  ...notes.map(n=>({...n,group:'notes',tag:'创作手记'})),
  ...prompts.map(p=>({...p,group:'films',tag:p.game?'提示词草案':'插画提示词',image:p.image||cover(p.game)})),...clips,
  ...games.map(g=>({...g,group:'games',tag:g.category,desc:g.description,image:cover(g.id)}))
]
const item = id=>records.find(x=>x.id===id)
const symbols = {tools:'code', notes:'pen', games:'game', films:'film'}
const hero = `<section class="hero">
  <div class="intro">
    <div class="kicker"><span></span>独立开发者 <i>·</i> AI 创作者</div>
    <h1>你好，我是 <em>Beyond<svg viewBox="0 0 225 17" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12Q90 -4 222 7Q109 6 9 16Z M32 15Q135 1 211 11Q116 7 32 15Z"/></svg></em></h1>
    <p>我在这里分享开源工具和 AI 工作流，<br>也记录做游戏、拍短片时的尝试与取舍。</p>
    <div class="buttons">${jump('tools','探索开源项目','btn')}<a class="plain" href="#about">关于我 ${icon('out')}</a></div>
  </div>
  <a href="#studio-art" class="art-link" aria-label="查看海岛工作台的插画提示词" title="查看这张插画的提示词"><img class="art" src="assets/studio.webp" width="1536" height="1024" alt="海岛上的工作台，放着电脑、手柄、场记板和笔记本"></a>
</section>`

function featured(){
  const picks = [
    ['project-memory','AI 如何记住上次的决定？','工作流','box','assets/memory.webp'],
    ['watch-sunwake','逐日 · 万羽朝阳','实机短片','film',cover('sunwake')],
    ['bottle-prompt','瓶中漂流 · 风暴里的灯','提示词草案','pen',cover('bottled-tides')]
  ]
  return `<section>${heading('star','精选内容',jump('all','查看全部'))}<div class="grid">${picks.map(([id,title,type,glyph,src])=>
    `<a class="pick" href="#${id}"><div class="visual">${img(src,title)}<span class="badge">${icon(glyph)} ${type}</span>
      ${id.startsWith('watch')?`<span class="play">${icon('play')}</span>`:''}</div>
      <h3>${title} ${icon('out')}</h3><p>${id==='project-memory'?'Project Memory · 从候选经验到项目记忆':id==='watch-sunwake'?'15 秒，跟着朱雀穿过霞海和日环。':item(id).desc}</p></a>`).join('')}</div></section>`
}
function toolGrid(){
  return `<div class="grid">${tools.map(t=>`<a class="tool" href="#${t.id}"><div><span class="tile ${t.icon}">${icon(t.icon)}</span><small>${t.tag}</small></div><h3>${t.name} ${icon('arrow')}</h3><p>${t.desc}</p></a>`).join('')}</div>`
}
function rows(list,showTag=true) {
  return `<div class="rows">${list.map(x=>`<a href="#${x.id}">${showTag?`<small>${esc(x.tag)}</small>`:''}<div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p></div>${icon('arrow')}</a>`).join('')}</div>`
}
function mediaGrid(list) {
  return `<div class="grid">${list.map(x=>`<article class="media">
    <a class="pick" href="#${x.id}"><div class="visual stage">${img(x.image,x.title)}
    <span class="badge">${esc(x.tag)}</span>${x.duration?`<span class="play">${icon('play')}</span><span class="time">${x.duration}</span>`:''}</div><h3>${esc(x.title)}${icon('out')}</h3></a>
    <p>${esc(x.desc)}</p>${x.group==='games'?`<div class="gamebuttons">${ext(x.url,'立即玩','btn btn-play')}${jump(x.id,'截图与玩法')}</div>`:''}</article>`).join('')}</div>`
}
function filters(values){
  return `<div class="filters">${['全部',...values].map((v,i)=>`<button aria-pressed="${!i}">${esc(v)}</button>`).join('')}</div><div id="filtered"></div>`
}
function renderList(id){
  const heads={
    tools:'有些问题，我不想每次都从头解决。这里收着我在开发中用到的 Skill 和工具。',
    notes:'记录当时为什么这样做，也留下一些还没有标准答案的问题。',
    films:'看实机短片，复制我用过的插画提示词，也可以试试还在构思中的镜头。',
    games:`${games.length} 个可以直接在浏览器里玩的作品。打开封面看截图和玩法。`,
    all:'按主题逛逛，或用右上角的搜索找一个具体问题。'
  }
  let body=''
  if(id==='home')body=hero+featured()+`<section class="block">${heading('code','开源项目',jump('tools','项目目录'))}${toolGrid()}</section>
    <section class="block">${heading('pen','创作手记',jump('notes','全部手记'))}${rows(notes,false)}</section>`
  if(id==='tools')body=toolGrid()+`<section class="block">${heading('pen','相关手记')}${rows([notes[0],notes[2]],false)}</section>`
  if(id==='notes')body=rows(notes,false)
  if(id==='films')body=heading('film','游戏实录')+mediaGrid(clips)+`<section class="block">${heading('pen','AI 镜头提示词')}${mediaGrid(records.filter(x=>x.text&&x.game))}</section>`
  if(id==='films')body+=`<section class="block">${heading('pen','本站插画 · 实际提示词')}${mediaGrid(records.filter(x=>x.text&&!x.game))}</section>`
  if(id==='games')body=filters([...new Set(games.map(x=>x.category))])
  if(id==='all')body=filters(Object.keys(symbols).map(k=>pages[k]))
  app.innerHTML=(heads[id]?`<div class="pagehead"><h1>${pages[id]}</h1><p>${heads[id]}</p></div>`:'')+body
  if($('#filtered')){
    const apply=button=>{
      document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===button))
      const label=button.textContent
      const list=id==='games'?records.filter(x=>x.group==='games'):records
      const results=list.filter(x=>label==='全部'||(id==='games'?x.tag:pages[x.group])===label)
      $('#filtered').innerHTML=id==='games'?mediaGrid(results):rows(results)
    }
    $('.filters').onclick=e=>{if(e.target.matches('button'))apply(e.target)}
    apply($('.filters button'))
  }
}
function snippet(text){
  return `<div class="snippet"><pre>${esc(text)}</pre><button class="plain" data-copy>${icon('copy')}复制文本</button></div>`
}
function toolDetail(x){
  const why=`<h2>${x.question}</h2><p>${x.body}</p><p>${x.use}</p>`
  if(x.id!=='project-memory')return why+`<h2>用虚构的队列命令试一试</h2>${snippet(x.sample)}
    <p>示例文件与安装说明都在 ${ext('https://github.com/beyond565976/feature-skills/blob/main/README.zh-CN.md','feature-skills','more')}，两个 Skill 可以分别安装。</p>
    <div class="buttons">${ext(x.url,'查看源代码')}${ext(x.example,'完整示例','soft')}</div>`
  return `<div class="buttons">${ext(x.url+'/blob/main/README.zh-CN.md',icon('github')+' 查看安装说明')}${ext(x.url+'/blob/main/examples/MEMORY.md','记忆示例','soft')}</div><img class="wide" alt="装着项目经验的蓝色卡片盒" src="assets/memory.webp">${why}
    <h2>一条经验怎么留下来？</h2><ol>
    <li><b>收集候选。</b>助手在回复末尾提议值得保留的发现，Hook 把它收进候选队列。候选暂时不会影响下一次回答。</li>
    <li><b>整理记忆。</b>整理程序判断哪些值得留下，合并重复经验，更新项目的 Markdown 文件。使用模型整理时，选中的内容会交给配置的 CLI 处理。</li>
    <li><b>按需找回。</b>下一次提问时，在本地检索正式记忆，只带回和当前任务有关的部分。这一步不调用模型。</li></ol>
    <h2>用 Codex 写代码，也可以用其他工具整理吗？</h2>
    <p>可以。比如在 Codex 里工作，等积累了一批候选，再交给 Antigravity 整理。整理也可以选择 Codex 或 Claude Code。</p>
    <p>默认不会自动调用整理工具。你可以手动运行，或者为一个可信项目配置定时检查。整理前请先确认候选经验和相关记忆可以交给所选服务。</p>
    <aside>支持 Codex、Claude Code 和 Google Antigravity，可在 macOS 和 Linux 上使用。安装后需要在指定的 Git 项目里启用。</aside>${jump('rules',notes[0].title)}<br>${jump('memory-art','查看封面插画提示词')}`
}
function gameDetail(x){
  return `<div class="buttons">${ext(x.url,'立即玩')}<button class="soft" id="copy-game">${icon('copy')}复制游戏链接</button></div>
    <figure><img id="shot" class="wide" src="${x.image}" alt="${esc(x.title)}"><figcaption>${esc(x.screenshots[0].caption)}</figcaption></figure>
    <div class="thumbs">${x.screenshots.map((s,i)=>`<button aria-pressed="${i===0}" data-shot="${i}">${img(s.src,s.caption)}</button>`).join('')}</div>
    <h2>怎么玩</h2><p>${esc(x.controls||x.description)}</p><ul>${(x.highlights||[]).map(h=>`<li>${esc(h)}</li>`).join('')}</ul>
    ${[...clips,...prompts].filter(p=>p.game===x.id).map(p=>jump(p.id,p.title)).join(' ')}
    ${x.id.startsWith('lantern-cove')?jump('lights',notes[1].title):''}`
}
function detail(x){
  let body=''
  if(x.id==='about')body=`<img class="smallart" src="assets/studio.webp" alt="我的海边工作台"><p>我喜欢把一个念头做成可以亲手试的东西。比如把一座小港口装进漂流瓶，或者让一本书摊开变成一座城。</p>
    <p>在这里我也记录另一半工作。怎么让 AI 理解一个老项目？为什么换了会话就得从头解释？有的尝试变成了开源工具，有的还只是手记。</p>
    <p>如果你在用这些工具，欢迎带着遇到的问题来交流。告诉我你的输入、预期和实际结果，记得先去掉私密信息。</p><div class="buttons">${social} ${ext('https://github.com/beyond565976/feature-skills/issues','讨论 Feature Skills','soft')}</div>`
  else if(x.group==='tools')body=toolDetail(x)
  else if(x.group==='games')body=gameDetail(x)
  else if(x.text&&!x.game)body=`<figure>${img(x.image,x.title,'illustration')}<figcaption>使用内置 imagegen 工具生成 · 下方为原始提示词</figcaption></figure><h2>${x.spec}</h2><p>${x.check}</p>${snippet(x.text)}${x.id==='studio-art'?jump('home','回到首页'):jump('project-memory','阅读 Project Memory 介绍')}`
  else if(x.text)body=`<figure>${img(x.image,'游戏截图','wide')}<figcaption>参考画面来自游戏实机。以下为创作草案，尚未试生成。</figcaption></figure><h2>${x.spec}</h2>${snippet(x.text)}<h2>试生成时看什么</h2><p>${x.check}</p>${jump(x.game,'查看原作与其他画面')}`
  else if(x.duration)body=`<video class="wide" controls playsinline preload="metadata" poster="${x.image}" src="videos/${x.game}.mp4"></video><p>游戏实机录制 · ${x.duration}</p><div class="buttons">${ext(game(x.game).url,'玩这款游戏')}${jump(x.game,'截图与玩法')}</div>`
  else body=(x.id==='lights'?`<div class="pair">${['lantern-cove','lantern-cove-v2'].map(id=>`<a href="#${id}">${img(cover(id),game(id).title)}${game(id).title} →</a>`).join('')}</div>`:'')+x.sections.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')+jump(x.related,'相关作品 · '+item(x.related).title)
  app.innerHTML=`<article class="reader"><div class="row"><a class="plain" href="#${x.group}">${icon('back')}${pages[x.group]}</a><button class="plain" id="share">${icon('share')}复制链接</button></div>
    <small>${esc(x.tag)}</small><h1>${esc(x.title)}</h1><p class="lead">${esc(x.desc)}</p>${body}</article>`
  $('#share').onclick=()=>copy(location.href)
  if($('[data-copy]'))$('[data-copy]').onclick=()=>copy($('pre').textContent)
  if($('#copy-game'))$('#copy-game').onclick=()=>copy(x.url)
  document.querySelectorAll('[data-shot]').forEach(b=>b.onclick=()=>{
    const s=x.screenshots[b.dataset.shot]
    $('#shot').src=s.src
    $('figcaption').textContent=s.caption
    document.querySelectorAll('[data-shot]').forEach(t=>t.setAttribute('aria-pressed',t===b))
  })
}
let timer
async function copy(value){
  try{await navigator.clipboard.writeText(value)}catch{window.prompt('请手动复制',value);return}
  $('#notice').textContent='已复制'
  clearTimeout(timer)
  timer=setTimeout(()=>$('#notice').textContent='',1700)
}
function menu(open){
  nav.classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
  $('#menu').setAttribute('aria-label',open?'收起导航':'展开导航')
  $('#menu').innerHTML=icon(open?'close':'menu')
}
function render(){
  const key=location.hash.slice(1)||'home'
  const x=key==='about'?{id:key,title:'你好，我是 Beyond',tag:'关于我',desc:'独立开发者，AI 创作者。',group:'home'}:item(key)
  const group=x?.group||(Object.hasOwn(pages,key)?key:'home')
  nav.innerHTML=['home','tools','notes','films','games'].map(k=>`<a href="#${k}" ${group===k?'aria-current="page"':''}>${pages[k]}</a>`).join('')
  menu(false)
  finder.close()
  document.title=(x?.title||pages[group])+' · Beyond Lab'
  if(x)detail(x)
  else renderList(group)
  window.scrollTo(0,0)
}
function search(){
  const terms=query.value.trim().toLowerCase().split(/\s+/)
  const list=records.filter(x=>terms.every(t=>[x.title,x.question,x.desc,x.tag,x.subtitle,x.id,pages[x.group],x.text].join(' ').toLowerCase().includes(t)))
  $('#results').innerHTML=list.length?rows(list):'<p>没搜到，试试「灯湾」「提示词」或「记忆」。</p>'
  $('#results').scrollTop=0
}
$('#search').innerHTML=icon('search')
$('#github').innerHTML=icon('github')
$('#close').innerHTML=icon('close')
$('#search').onclick=()=>{menu(false);query.value='';search();finder.showModal();query.focus()}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'))
$('#up').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
query.oninput=search
query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#results a')?.click()}}
finder.onclick=e=>{if(e.target.closest('a')||e.target===finder)finder.close()}
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.composedPath().includes($('#menu')))menu(false)})
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!finder.open){e.preventDefault();$('#search').click()}
  if(e.key==='Escape')menu(false)
})
window.addEventListener('hashchange',render)
render()
