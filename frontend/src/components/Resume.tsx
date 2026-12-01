/**
 * 个人简历页（#/resume）：Figma 画板 595×1495 精确还原版。
 * 样式自包含于 <style>（路由切走即卸载）；图片已提取为静态资源 assets/resume/*。
 * 版权提示：正文左对齐（不用 justify，避免 DOI 长链接把中文行距撑开）。
 */
const resumeCss = `
.resume-sheet-root{--crimson:#971943;--pink:#F6E4EA;--ink:#3E3E3E;--sub:#626262;
  --font:"Inter","SF Pro Text",-apple-system,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;--w:595px}
/* 注意：此处不加 *{margin:0...} 通用重置——注入样式无层级会压过所有 Tailwind 工具类；
   Tailwind Preflight 已提供同等重置 */
.resume-sheet-root{font-family:var(--font);-webkit-font-smoothing:antialiased}
.sheet{position:relative;width:var(--w);min-height:1495px;margin:0 auto;background:#fff;
  box-shadow:0 2px 24px rgba(0,0,0,.14);overflow:hidden;color:var(--ink)}
@media print{
  body{background:#fff}
  .sheet{margin:0;box-shadow:none}
  header.fixed,.no-print{display:none!important}
}

/* ---------- 顶部个人信息（组合） ---------- */
.top{position:relative;height:209px}
.top .photo{position:absolute;left:22px;top:27px;width:104px;height:158px;object-fit:cover;display:block}
.top .logo{position:absolute;left:472px;top:27px;width:101px;height:100px}
.top .name{position:absolute;left:150px;top:50px;font-size:30px;font-weight:700;
  letter-spacing:7.8px;line-height:36px;color:var(--crimson)}
.top .info{position:absolute;top:100px;font-size:12px;line-height:17.76px}
.top .infoL{left:153px}
.top .infoR{left:333px}
.top .info b{font-weight:700;color:var(--ink)}
.top .info span{color:var(--sub)}

/* ---------- 正文 Frame 40 ---------- */
.body{padding:0 22px 24px}
.sec{margin-bottom:15px}
.bar{position:relative;height:23px;background:var(--pink);border-radius:3px;margin-bottom:10px}
.bar::before{content:"";position:absolute;left:0;top:0;width:4px;height:23px;background:var(--crimson);border-radius:3px 0 0 3px}
.bar h2{position:absolute;left:11px;top:3px;font-size:15px;font-weight:700;line-height:18px;color:var(--crimson);letter-spacing:.5px}

/* 学历行 */
.edurow{display:flex;justify-content:space-between;align-items:baseline;padding:0 12px;
  font-size:11px;line-height:17.76px;margin-bottom:6px}
.edurow div{white-space:nowrap}
.edurow .b1,.edurow .b2,.edurow .b3{font-weight:700;color:var(--ink)}
.edurow .t{color:var(--sub);text-align:right}
.edurow a.edu{color:var(--crimson);text-decoration:none}
.edurow a.edu:hover{text-decoration:underline}

/* 圆点条目（左对齐，不用 justify：避免长链接换行把中文行距撑开） */
.b{display:flex;padding-left:14px;margin-top:4px;font-size:11px;line-height:16.28px}
.b:first-child{margin-top:0}
.b .dot{flex:0 0 5px;width:5px;height:5px;border-radius:50%;background:var(--crimson);margin-top:5.6px;margin-right:5px}
.b p{flex:1;color:var(--ink)}
.b p a.doi{color:var(--crimson);text-decoration:underline;text-underline-offset:2px;font-weight:600;white-space:nowrap}
.b.sub p{color:var(--sub)}

/* 双栏（个人特点） */
.cols{display:grid;grid-template-columns:253px 1fr;column-gap:30px}
.colhead{font-size:11px;font-weight:700;color:var(--ink);line-height:16.28px;margin-bottom:6px}

/* 经历条目 */
.entry{margin-bottom:12px}
.entry:last-child{margin-bottom:0}
.entryhead{display:flex;align-items:baseline;gap:14px;padding-left:12px;
  font-size:12px;line-height:17.76px;margin-bottom:6px}
.entryhead .c1{flex:1 1 auto;min-width:0;font-weight:700;color:var(--ink);white-space:nowrap}
.entryhead .c2{flex:0 0 auto;font-weight:700;color:var(--ink);white-space:nowrap}
.entryhead .t{flex:0 0 auto;color:var(--sub)}
`

/** 圆点条目 */
function B({ children, sub = false }: { children: React.ReactNode; sub?: boolean }) {
  return (
    <div className={sub ? 'b sub' : 'b'}>
      <i className="dot" />
      <p>{children}</p>
    </div>
  )
}

/** 经历条目头：单位 / 职务 / 时间 */
function EntryHead({ c1, c2, t }: { c1: string; c2: string; t: string }) {
  return (
    <div className="entryhead">
      <div className="c1">{c1}</div>
      <div className="c2">{c2}</div>
      <div className="t">{t}</div>
    </div>
  )
}

export default function Resume() {
  return (
    // 三段式页面：页头（标题+导出）→ 居中画板 → 页脚注记，整体沿用站点设计语言
    <div className="resume-sheet-root min-h-screen bg-paper">
      <style>{resumeCss}</style>
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        {/* 单列纵向布局：页头 / 画板 / 页脚与画板同宽，纵向一条中轴 */}
        <div className="mx-auto w-[595px] max-w-full">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
                附录 · 求职材料
              </span>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">个人简历</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
              长隆 AI 美术师（资产设计）岗位投递简历：教育背景、个人特点、全栈工具流、
              工作经历与竞赛经历一览。正文左对齐排版，DOI 与院校链接均可点击跳转，支持一键导出 PDF。
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="no-print flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium text-ink/70 transition hover:border-teal hover:text-teal"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" rx="1" />
            </svg>
            导出 PDF
          </button>
        </div>

          {/* 画板：595px 精确还原，窄屏横向滚动 */}
          <div className="mt-6 overflow-x-auto pb-2">
            <div className="sheet">
        {/* ===== 顶部个人信息（组合） ===== */}
        <header className="top">
          <img className="photo" src="assets/resume/photo.png" alt="证件照" />
          <img className="logo" src="assets/resume/logo.png" alt="校徽" />
          <div className="name">张滨</div>
          <div className="info infoL">
            <b>电　　　　话：</b><span>198-6543-7274</span><br />
            <span>微　　　　信：</span>wx_0419991949<br />
            <b>求职意向：</b>AI美术师（资产设计）<br />
            <span>现居城市：</span>广州·番禺（近大石）
          </div>
          <div className="info infoR">
            <span>性　　　　别：</span>男<br />
            <span>出生年月：</span>1999.6.2<br />
            <span>年　　　　龄：</span>26<br />
            <span>邮　　　　箱：</span>zbyingwusuozhu04@126.com
          </div>
        </header>

        {/* ===== Frame 40 正文 ===== */}
        <main className="body">
          {/* 教育背景 */}
          <section className="sec">
            <div className="bar"><h2>教育背景</h2></div>
            <div className="edurow">
              <div className="b1"><a className="edu" href="https://yssjxy.gdut.edu.cn/index.htm" target="_blank" rel="noopener">广东工业大学（本科）</a></div>
              <div className="b2"><a className="edu" href="https://yssjxy.gdut.edu.cn/xb2022/szdw_v2.htm" target="_blank" rel="noopener">数字媒体艺术 - 艺术学学士</a></div>
              <div className="b3"><a className="edu" href="https://yssjxy.gdut.edu.cn/rcpy/bkjy/zysz/szmtys.htm" target="_blank" rel="noopener">GPA：4.2/5.0（专业前10%）</a></div>
              <div className="t"><a className="edu" href="https://yssjxy.gdut.edu.cn/xb2022/rcpy_v2/bkjy_v2/zysz_v2/szmtys.htm" target="_blank" rel="noopener">2019.09 ~ 2023.06</a></div>
            </div>
            <B>核心课程：设计造型、设计色彩、数字娱乐概念设计、三维基础与三维动画、视听语言、剧本创作、数字影像与剪辑、后期合成、交互设计与应用</B>
            <B>荣誉奖项：国家助学金、校优秀学生二等奖、学业进步奖、“优秀部长”荣誉称号</B>
            <B>
              学术成果：第三作者发表 Chinese CHI 论文（广彩瓷VR视觉资产与场景设计），
              <a className="doi" href="https://doi.org/10.1145/3490355.3490373" target="_blank" rel="noopener">DOI: 10.1145/3490355.3490373</a>
            </B>
            <B>外语水平：大学英语四级（CET-4）</B>
          </section>

          {/* 个人特点 */}
          <section className="sec">
            <div className="bar"><h2>个人特点</h2></div>
            <div className="cols">
              <div>
                <div className="colhead">【 🧑‍🎨核心匹配能力】</div>
                <B sub>🧠 AI 生图与提示词工程（文生图/图生图/参考图控制）</B>
                <B sub>🎨 角色·场景概念设计与资产落地</B>
                <B>🧬 高难度生成攻关（一致性·光影·风格）</B>
                <B sub>📚 剧本理解与视觉叙事</B>
                <B sub>✨ 数字资产管理体系设计</B>
              </div>
              <div>
                <div className="colhead">【 🌱个人特质】</div>
                <B sub>🖌️ 传统美术功底 · PS/Procreate 手绘与后期</B>
                <B sub>❤️ 审美把控 · 珍视每一次输出的视觉品质</B>
                <B sub>🔬 AI 工作流方法论化 · 持续沉淀复用</B>
                <B sub>🦌 动物习性转译 · 拟人角色设计</B>
              </div>
            </div>
          </section>

          {/* 全栈工具流 */}
          <section className="sec">
            <div className="bar"><h2>全栈工具流</h2></div>
            <B>🖼️ AI 生图：Midjourney｜即梦｜Nano Banana｜Stable Diffusion｜ComfyUI</B>
            <B>🎬 AI 视频：Sora｜Runway｜Kling｜即梦</B>
            <B>🎨 视觉后期：Photoshop｜Procreate｜Premiere｜After Effects</B>
            <B>📝 LLM 剧本流：ChatGPT｜Claude｜Gemini｜DeepSeek｜豆包</B>
            <B>⚙️ AI 工程：Cursor｜VS Code｜Git/GitHub｜n8n + 飞书｜XMind</B>
          </section>

          {/* 学术成果 */}
          <section className="sec">
            <div className="bar"><h2>学术成果</h2></div>
            <B>📌 第三作者发表 Chinese CHI 2021 论文：非遗VR课程学习体验（广彩瓷VR视觉资产与场景设计）</B>
          </section>

          {/* 证书 */}
          <section className="sec">
            <div className="bar"><h2>证书</h2></div>
            <B>🌐 外语水平：大学英语四级证书</B>
            <B>🔬 学术论文：Chinese CHI 2021 第三作者（VR 视觉资产与场景设计）</B>
            <B>🏆 荣誉奖项：国家助学金、校优秀学生二等奖、学业进步奖、“优秀部长”荣誉称号</B>
          </section>

          {/* 工作经历 */}
          <section className="sec">
            <div className="bar"><h2>工作经历</h2></div>
            <div className="entry">
              <EntryHead c1="广州宜阅科技有限公司" c2="影视AIGC设计师 → B端AI产品经理" t="2023.09 - 2026.05" />
              <B>四段晋升：影视AIGC设计师（4部漫剧全链路）→ 概念设计助理（5部剧集概念）→ AI漫剧组长/副导演（5部，13人精简至7人）→ 真人剧策划·事业部B端AI产品经理</B>
              <B>高难攻关：以提示词模板、参考图控制与资产复用解决多角度角色一致性、复杂光影与跨镜头风格统一，将传统概念设计 3-6 个月压缩至周级迭代</B>
              <B>平台与资管：主导事业部AIGC平台StoryForge设计与内部投入使用（5大模块/6大页面/模型选型）；单部周期3个月→1周，单组13→5人，累计统筹真人剧20+部</B>
            </div>
            <div className="entry">
              <EntryHead c1="独立 AI 设计与开发实践" c2="独立开发者" t="2026.05 - 至今" />
              <B>实践探索：持续开展 AI Agent、AI 互联网产品、AIGC 工具的设计与开发实践，覆盖需求拆解、原型验证、迭代与部署全闭环</B>
              <B>轨迹调研：对个人 AI / Agent 使用轨迹做结构化调研，沉淀 723 条事件记录</B>
              <B>方法论沉淀：将 AI 生图逻辑研究方法论化，形成提示词工程、工作流管理与质量评估方法</B>
              <B>作品沉淀：以拟人动物角色、多角度一致性与复杂光影为课题，持续产出 AI 概念设计与资产复用练习</B>
            </div>
          </section>

          {/* 竞赛经历 */}
          <section className="sec">
            <div className="bar"><h2>竞赛经历</h2></div>
            <div className="entry">
              <EntryHead c1="国家级“设计酱” / 省级“广彩瓷”VR - 互联网+大赛" c2="小组组长" t="2020.09-2022.03" />
              <B>统筹推进：8人/6人小组组长，负责“设计酱”网站与“广彩瓷”VR两个项目全流程推进、阶段性汇报与国赛省赛报送</B>
              <B>科研落地：“广彩瓷”VR 项目为 Chinese CHI 科研的落地载体，将 30 件广彩瓷形态与 8 类工艺工具转化为虚拟互动资产</B>
              <B>平台上线：“设计酱”小程序线上平台从 0 到 1 策划上线，投入学院师生使用</B>
            </div>
            <div className="entry">
              <EntryHead c1="学院艺术设计作品展览" c2="策展助手" t="2021.03 - 2022.06" />
              <B>统筹执行：统筹国际工作坊数十门课程、五十余项设计作品的月度展览时序与现场落地</B>
              <B>师生对接：协助各课程教师完成设计作品收集、展陈需求确认与排期协调</B>
              <B>作品规模：覆盖国际工作坊数十门课程产出与五十余项学生设计作品</B>
            </div>
          </section>
        </main>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-ink/45">
          简历内容版权归张滨所有 · 本页用于长隆 AI 美术师（资产设计）岗位求职投递
        </p>
        </div>
      </div>
    </div>
  )
}
