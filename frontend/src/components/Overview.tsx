import { characters, groupMeta } from '../data/characters'

/** 妹猪和朋友仔 · 9 角色名单（对比缩略图来自 meizhu/roster/） */
const meizhuRoster = [
  { id: 'meizhu', name: '妹猪', species: '熊猫', remark: '主角 · 另有 codex 版再设计' },
  { id: 'xiaoyezi', name: '小叶子', species: '考拉', remark: '' },
  { id: 'weifeng', name: '威风', species: '大象', remark: '' },
  { id: 'coco', name: 'Coco', species: '黑猩猩', remark: '' },
  { id: 'huahua', name: '花花', species: '树懒', remark: '' },
  { id: 'zhuangzhuang', name: '壮壮', species: '山魈', remark: '' },
  { id: 'sigua', name: '丝瓜', species: '小猴', remark: '' },
  { id: 'nazong', name: '纳总', species: '长鼻猴', remark: '' },
  { id: 'liqiu', name: '立秋', species: '犀牛', remark: '' },
]

function Badge({ tone, children }: { tone: 'done' | 'wip'; children: string }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${
        tone === 'done' ? 'bg-teal-soft text-teal' : 'bg-amber-soft text-amber'
      }`}
    >
      {children}
    </span>
  )
}

function Thumb({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-14 w-24 rounded-md border border-line bg-white object-contain p-0.5"
    />
  )
}

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20 border-t border-line bg-card/60 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
          资产总览 · 两条 IP 轨
        </span>
        <h2 className="mt-4 text-2xl font-bold sm:text-3xl">剧目资产展陈总表</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/60">
          两个剧目角色资产从上到下逐一展陈：原形象（官方基准）与 AI 再设计资产对照，
          并标注当前完成度与后续规划。
        </p>

        {/* 剧目一：卡卡虎大冒险 */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold">《卡卡虎大冒险》· 14 角色</h3>
            <Badge tone="done">已完成 · 资产齐配</Badge>
          </div>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-paper">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-ink/55">
                  <th className="px-4 py-3 font-medium">角色</th>
                  <th className="px-4 py-3 font-medium">物种</th>
                  <th className="px-4 py-3 font-medium">分组</th>
                  <th className="px-4 py-3 font-medium">原形象</th>
                  <th className="px-4 py-3 font-medium">再设计 · 全身立绘</th>
                  <th className="px-4 py-3 font-medium">视图设定板</th>
                  <th className="px-4 py-3 font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {characters.map((c) => (
                  <tr key={c.id} className="border-b border-line/70 last:border-0 hover:bg-card/70">
                    <td className="px-4 py-2.5 font-bold">{c.name}</td>
                    <td className="px-4 py-2.5 text-ink/60">{c.species}</td>
                    <td className="px-4 py-2.5">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] ${groupMeta[c.group].chip}`}>
                        {groupMeta[c.group].label}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <Thumb src={c.official} alt={`${c.name} 原形象`} />
                    </td>
                    <td className="px-4 py-2.5">
                      {c.fullbody ? (
                        <Thumb src={c.fullbody} alt={`${c.name} 再设计全身立绘`} />
                      ) : (
                        <span className="text-xs text-ink/40">待补</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5">
                      {c.board ? (
                        <Thumb src={c.board} alt={`${c.name} ${c.boardType ?? '设定板'}`} />
                      ) : (
                        <span className="text-xs text-ink/40">待补</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5">
                      <Badge tone="done">齐配</Badge>
                      {c.id === 'dachui' && (
                        <span className="ml-1 whitespace-nowrap text-[11px] text-ink/50">高清板重制中</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink/50">
            规划：14/14 角色已完成「原形象 → 再设计 → 资产化」全流程；下一步为 14 大锤设定板高清重制
            与风格矩阵扩展。
          </p>
        </div>

        {/* 剧目二：妹猪和朋友仔 */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold">《妹猪和朋友仔》· 9 角色</h3>
            <Badge tone="wip">制作中 · 初版完成</Badge>
          </div>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-paper">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-ink/55">
                  <th className="px-4 py-3 font-medium">角色</th>
                  <th className="px-4 py-3 font-medium">物种</th>
                  <th className="px-4 py-3 font-medium">原片形象</th>
                  <th className="px-4 py-3 font-medium">毛发化再设计</th>
                  <th className="px-4 py-3 font-medium">状态 / 规划</th>
                </tr>
              </thead>
              <tbody>
                {meizhuRoster.map((m) => (
                  <tr key={m.id} className="border-b border-line/70 last:border-0 hover:bg-card/70">
                    <td className="px-4 py-2.5 font-bold">{m.name}</td>
                    <td className="px-4 py-2.5 text-ink/60">{m.species}</td>
                    <td className="px-4 py-2.5">
                      <Thumb src={`assets/meizhu/roster/${m.id}_before.webp`} alt={`${m.name} 原片形象`} />
                    </td>
                    <td className="px-4 py-2.5">
                      <Thumb src={`assets/meizhu/roster/${m.id}_after.webp`} alt={`${m.name} 毛发化再设计`} />
                    </td>
                    <td className="px-4 py-2.5 text-xs text-ink/60">
                      {m.remark ? (
                        <span className="font-medium text-amber">{m.remark}</span>
                      ) : (
                        <span>初版完成 · 演绎版推进中</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink/50">
            规划：真演绎版造型、背面视图与一致性攻关推进中，完成后在画廊正式上线。
          </p>
        </div>
      </div>
    </section>
  )
}
