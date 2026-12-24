const repository = 'https://github.com/beyond565976/feature-skills'
export const tools = [
  {id:'feature-spec',name:'Feature Spec',tag:'开源 Skill',icon:'list',desc:'开工前，先找出需求里还没说清的地方。',title:'“加个计数”到底要输出什么？',
   body:'接手一个已有项目时，最容易忘记的是旧行为。比如一个命令在列表为空时会打印“暂无任务”。如果要把计数交给脚本读取，这句提示还该不该出现？',
   use:'先让 Agent 读入口和现有实现，列出必须由你决定的分歧。逐项确认后，留下这轮定稿，再把它交给负责实现的 Agent。',sample:'/feature-spec 给队列命令加个计数，筛选待办时也能用，要能接到脚本里。入口是 queue_cli.py，先和我确认范围。'},
  {id:'feature-map',name:'Feature Map',tag:'开源 Skill',icon:'map',desc:'把分散在多次提交里的改动，按功能入口整理成地图。',title:'隔了两周，哪里还在处理旧任务？',
   body:'“只看待办时混进了旧任务。”收到这样的反馈，按时间翻提交往往要绕一圈。我更想从用户碰到问题的那个入口出发，先找到过滤逻辑。',
   use:'给出提交范围，按功能查到入口、实现和已知问题。有定稿时还可以对照当初的决定，看代码走到了哪里、为什么有差异。',sample:'$feature-map 为「队列待办」生成改动地图，范围是 HEAD~2..HEAD。请参考需求文档 examples/queue-request.txt，标出和定稿不同的地方。'},
  {id:'project-memory',name:'Project Memory',tag:'开源工具',url:'https://github.com/beyond565976/project-memory',icon:'box',desc:'项目里踩过的坑，换个会话、换个助手也能找回来。',title:'换一个会话，AI 还记得这个项目吗？',
   body:'我不想每次开新会话都重新解释一遍项目，也不希望一次偶然的猜想变成永久规则。于是我把“先记下来”和“以后都要用”分开了。',
   use:'比如某个 3D 项目做截图对比，固定了场景种子，两次画面还是不一样。查到最后，是 GTAOPass 的去噪纹理另有随机源。这条经验连同验证方法写进项目后，下次再问“为什么截图还有差异”，检索命中时，助手就能先从这里查起。'}
]
for (const t of tools.slice(0,2)) {
  t.url = repository + '/tree/main/skills/' + t.id
  t.example = repository + '/blob/main/examples/' + t.id + '.md'
}
export const notes = [
 {id:'rules',title:'AI 犯了一次错，就要加一条永久规则吗？',desc:'有些错误，换一份输入就消失了。有些却会跟着项目走很久。',related:'project-memory',sections:[
 ['先保留现场','假设让 AI 给一段游戏实录写文案，它把“试玩”写成了“正式上线”。最省事的反应是立刻给所有任务加一句“不要说正式上线”。可下次，游戏真的上线了呢？'],
 ['把两个问题分开','先看这次给它的材料里有没有发布状态。没有，就补输入。已经有了，它仍然写错，才需要看这个环节如何判断。拿一段试玩和一段正式版各跑一次，看看改动会不会伤到原本正确的那一段。'],
 ['让规则留在它该在的地方','只影响这次文案的，写在这次任务里。影响整条发布流程的，放在发布前检查。跨会话仍然有用的事实，才值得进入项目记忆。我想留住的是判断条件，也包括哪些时候不该套用这条规则。']]},
 {id:'lights',title:'同一座灯塔，你先看见了什么？',desc:'《灯湾》留下了两个版本。多一些细节，能不能让人更容易找到回家的路？',related:'lantern-cove-v2',sections:[
 ['先别看版本名','看两张图，留意自己第一眼看的是灯塔、石岸，还是海上的小船。这个小世界的目标很简单，点亮五盏灯，让船回来。'],
 ['漂亮和好找是两件事','初版的光落在水上，精修版的石岸、台阶和灯塔更清楚。我更好奇的是，多出来的细节会把人引向下一盏灯，还是让人停下来观察石头？'],
 ['怎么判断','两张封面的角度和光照都不一样，凭图很难下结论。可以各玩一次，试试不读提示能不能找到第一盏灯，再观察什么时候注意到船动了。']]},
 {id:'map-note',title:'为什么做完一个功能，还要给它画一张地图？',desc:'从一条“旧任务混进来了”的反馈，反过来看开发记录该怎么留。',related:'feature-map',sections:[
 ['从反馈出发','提交记录回答了先改什么、后改什么。可两周以后有人说“待办里怎么还有已完成的任务”，我首先需要知道的，是列表从哪里进、在哪里过滤、哪些条件会绕过去。'],
 ['把分歧写清楚','假设定稿要求隐藏缺少完成标记的旧记录，代码却保留了它们。地图里最值得留下的就是这个差异。查不到变更原因时，留一句“原因未确认”，比编出一个兼容性故事更有用。'],
 ['让下一个人有路可走','我会在入口旁边放需求决定、代码位置和验证方法。接手的人能沿着它重新判断，地图也能随着下一批提交更新。']]}
]
export const films = [
 ['kite-archipelago-a','镜池晚霞','18 秒'],['silver-shoal-a','气泡围猎','15 秒'],['mossback-walkers-a','驮水归林','15 秒'],
 ['sunwake','万羽朝阳','15 秒'],['foldtown','书脊两边','21 秒'],['furpeak','云上露营','15 秒'],
 ['event-horizon','引力回旋','19 秒'],['arcade-airplane','双域破阵','16.5 秒']
]
// 首页放映台，画面在 assets/stage/<id>.mp4 和同名 .jpg
export const spotlight = [
 ['sunwake','化身朱雀，追着日环穿过霞海。'],
 ['bottled-tides','一座小港口住进玻璃瓶，跟着它漂过晴天和风暴。'],
 ['event-horizon','贴着黑洞飞行，随时决定返航，还是再深一点。'],
 ['foldtown','一条街住在立体书里，合上书页，两栋楼就挨到一起。'],
 ['furpeak','替熟睡的山兽梳毛，给背包客开出一条小径。']
]
// 第一张截图不适合当封面时，指定用第几张（从 0 数）
export const coverShots = {'arcade-airplane':1,'meteor-flail':1}
// 封面自带标题的作品，列表里不放大裁切
export const titled = ['sunwake','ice-breaker','freefall-kick','wall-riders','downhill-riot']
// 新游戏未列入时，按 projects.json 的 category 归类
export const collections = [
 {id:'toys',name:'小机关',desc:'梳毛、折书、戳泡泡',cover:'foam-rooms',games:['borrowed-shells-a','silken-nocturne-a','velvet-echo-a','shadow-play-valley-a','furpeak','foldtown','drum-parade','quilt-hills','silk-wind','prism-bower','jelly-dive','dew-post','foam-rooms','noon-shade','fossil-basin']},
 {id:'kitchen',name:'厨房与茶会',desc:'煎蛋、煮汤、捏寿司',cover:'train-diner',games:['cloudloaf','fern-teatime','bunny-cloud-kitchen','train-diner','dusk-canteen','plate-tales','tomato-glasshouse','lacquer-sushi']},
 {id:'scenes',name:'灯火与风景',desc:'点一盏灯，慢慢逛',cover:'tsukimi-mart',games:['kite-archipelago-a','silver-shoal-a','mossback-walkers-a','bottled-tides','tsukimi-mart','lantern-cove-v2','lantern-cove','rainlight-alley','maple-mill','drawer-haven','xiaobao-world']},
 {id:'action',name:'飞行与街机',desc:'冲刺、漂移、打头目',cover:'mirrortide',games:['sunwake','event-horizon','mirrortide','arcade-airplane','downhill-riot','wall-riders','freefall-kick','ice-breaker','meteor-flail']}
]
export const prompts = [
 {id:'bottle-prompt',game:'bottled-tides',title:'瓶中漂流 · 风暴里的灯',desc:'从一张黄昏海景出发，设计一镜到底的天气变化。',spec:'图生视频 · 6 秒 · 横屏',text:'低机位贴近海面，镜头缓慢推近玻璃漂流瓶。前两秒，瓶子随浪抬起，瓶内灯塔的暖光透过玻璃。接着乌云遮住夕阳，斜雨扫过海面。最后一秒，远处闪电照亮浪尖，瓶里的灯保持明亮。全程一个镜头，保持瓶口朝向、船帆数量与灯塔位置一致，海水留在瓶外。',check:'先检查瓶口有没有转向、海水有没有穿透玻璃，再看风暴中还能不能看见灯光。'},
 {id:'paper-prompt',game:'foldtown',title:'折页小城 · 纸猫的跳跃',desc:'让两栋房子在书页合拢时靠近，接住一只纸猫。',spec:'图生视频 · 5 秒 · 横屏',text:'微距拍摄半开的立体书。固定镜头，两侧纸楼随书页缓慢靠近，折痕和裁切边缘清晰可见。一只白色纸猫蹲低，从左边的阳台跃起，落到右边窗台，纸尾巴轻轻弹动一次。夕阳穿过纸窗，投下柔软的橙色光斑。保留原有街道布局和纸张质感。',check:'检查书页是否沿书脊转动，纸猫是否完整起跳和落地。'}
]

// Source prompts for the two illustrations used on this site.
prompts.push(
  {id:'studio-art',image:'assets/studio.webp',title:'海岛工作台 · 首页插画',desc:'把代码、电影和游戏放在同一张桌子上。',spec:'首页插画 · 横向 3∶2',text:'Create a single exquisite original hand-painted editorial spot illustration, landscape 3:2, a hero art asset for the right half of a Chinese independent AI creator\'s personal journal website. JUST THE ART, no website frame, no type or glyphs, no lettering, no borders, no logo, no captions. On blank warm ivory paper #faf8f1 with all four outer edges blank natural cream so the art can blend seamlessly. The artwork has a deliberately irregular hand-painted silhouette, fills the canvas almost to edges with just 4% breathing room. The subject is a charming, very richly detailed impossible miniature coastal writer and programmer\'s studio diorama on a single small rocky island surrounded by a few curling brushstrokes of turquoise waves. Three-quarter view from slightly above, broad horizontal composition. Main large focal object is a warmly lit wooden desk with drawers, big OPEN midnight-blue laptop showing a tiny peaceful pixel art mountain sunrise and small colored dashes as code, yellow articulated desk lamp, a steaming ceramic blue coffee mug, a cream paper spiral notebook with pencil, a little coral and navy retro game controller, and a small black and cream film clapperboard propped near a stack of books. These read as one cozy connected workspace, not floating icons. A whimsical miniature red-and-ivory striped lighthouse towers on rocks at the back right, small cypress trees and wild grasses. Tiny white paper airplane soaring on the left with dotted looping flight path, a few tiny seabirds, golden yellow round sun, a couple pale blue clouds. A tiny white sailboat with an orange sail at water level. Expressive, tactile, nostalgic, joyful sophisticated mid-century gouache and colored pencil on grainy paper, gorgeous saturated ultramarine, deep ink navy, sea turquoise, terracotta vermilion and saffron, crisp warm highlights and stippled printed textures. Hand made editorial picture book with strong draftsmanship, dimensional painterly shadows. No human. Not 3d render, not generic vector clipart, not photorealistic. Lose edges into the pale cream background. Vibrant, calm and clear.',check:'想画自己的工作台，可以换掉桌面的物品。先选一个最能代表你的物件，再放两三个小道具。保留暖白底、光影和手绘边缘，方便插画融入页面。'},
  {id:'memory-art',image:'assets/memory.webp',title:'记忆卡片盒 · 文章封面',desc:'怎么用一个蓝色抽屉讲清楚项目记忆？',spec:'文章封面 · 横向 16∶9',text:'One beautiful full-bleed landscape 16:9 editorial gouache print, a cover illustration for a coding essay on the theme "memory". Closeup looking slightly down at a vivid small cobalt blue metal library index-card box on a pale sky-blue worktop, one drawer slid open towards viewer filled with warm ivory index cards with colored tabs and little hand drawn blue lines. One cream index card floats above it with a prominent yellow star, alongside two loose little yellow sticky notes and a single orange wooden pencil on the table; lively navy ink dashed flight path arcs around the cards. Three tiny warm golden four-point glints. A few blue ink diagrams on the worktop trailing into the edge of the picture. Strong clean single-subject silhouette in the central 60 percent. Playful smart and simple aesthetic. Hand painted vintage midcentury gouache, dry brush texture, grainy and rich risograph print, painterly shadows. Strong blues, warm orange, lemon yellow. Full bleed cornflower light blue background to all edges. No white border, no people, absolutely no readable text, no letters, no typography, no watermark, no logo.',check:'把抽屉换成和主题有关的物品。保留单一主体、四周留白和三种主色，小尺寸缩略图才容易看清。'}
)
