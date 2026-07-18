import { useState, type ReactNode } from 'react'

export const visualOptions = [
  ['vectors', 'Vectors & projections'], ['pca', 'Eigenvectors & PCA'], ['distributions', 'Probability distributions'], ['entropy', 'Entropy & KL divergence'], ['gradient', 'Gradient descent'], ['features', 'Neural feature learning'], ['embeddings', 'Embedding spaces'], ['reconstruction', 'Reconstruction vs representation'], ['contrastive', 'Contrastive positive/negative pairs'], ['masking', 'Context & target masking'], ['latent', 'Pixel vs latent prediction'], ['jepa', 'JEPA components'], ['world-model', 'World model planning'],
] as const

export type VisualKey = typeof visualOptions[number][0]

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

export function VisualLab({ initial = 'vectors', compact = false }: { initial?: string; compact?: boolean }) {
  const valid = visualOptions.some(([key]) => key === initial) ? initial as VisualKey : 'vectors'
  const [kind, setKind] = useState<VisualKey>(valid)
  const [value, setValue] = useState(55)
  const [playing, setPlaying] = useState(false)
  const current = visualOptions.find(([key]) => key === kind)?.[1] ?? 'Visual'
  const caption = captions[kind]

  return <section className={`visual-lab ${compact ? 'compact' : ''}`} aria-label={`${current} interactive visualisation`}>
    {!compact && <div className="visual-lab-head"><div><span className="eyebrow">Interactive visual laboratory</span><h3>{current}</h3></div><label className="select-label">Visual<select value={kind} onChange={(event) => { setKind(event.target.value as VisualKey); setValue(55); setPlaying(false) }} aria-label="Choose visualisation">{visualOptions.map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label></div>}
    <div className="scene-wrap"><Scene kind={kind} value={value} playing={playing} /></div>
    <div className="visual-controls"><label><span>{controls[kind]}</span><input aria-label={controls[kind]} type="range" min="0" max="100" value={value} onChange={(event) => setValue(Number(event.target.value))} /></label>{(kind === 'gradient' || kind === 'world-model') && <button className="button ghost small" onClick={() => { setPlaying((state) => !state); setValue((x) => (playing ? x : clamp(x + 18, 0, 100))) }}>{playing ? 'Pause simulation' : 'Step simulation'}</button>}</div>
    <p className="visual-caption">{caption(value)}</p>
  </section>
}

function Scene({ kind, value, playing }: { kind: VisualKey; value: number; playing: boolean }) {
  const Svg = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 640 300" role="img" aria-label={`${visualOptions.find(([key]) => key === kind)?.[1]} diagram`}>{children}</svg>
  const grid = <><path className="grid" d="M60 30V270M140 30V270M220 30V270M300 30V270M380 30V270M460 30V270M540 30V270M620 30V270M30 60H610M30 120H610M30 180H610M30 240H610" /></>
  const Arrow = ({ x1, y1, x2, y2, color = '#ff7a59', dashed = false }: { x1:number|string;y1:number|string;x2:number|string;y2:number|string;color?:string;dashed?:boolean }) => <><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3" strokeDasharray={dashed ? '8 8' : undefined} markerEnd="url(#arrow)" /></>
  const defs = <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#ff7a59" /></marker><linearGradient id="latent-gradient" x1="0" x2="1"><stop stopColor="#7dd3fc"/><stop offset="1" stopColor="#a78bfa"/></linearGradient></defs>
  if (kind === 'vectors') {
    const vx = 140 + value * 2.5, vy = 190 - value * 0.9
    const px = 60 + (vx - 60) * .72, py = 240 + (vy - 240) * .72
    return <Svg>{defs}{grid}<line className="axis" x1="60" y1="240" x2="590" y2="240"/><line className="axis" x1="60" y1="260" x2="60" y2="40"/><Arrow x1={60} y1={240} x2={vx} y2={vy} color="#5eead4"/><Arrow x1={60} y1={240} x2={430} y2={85} color="#fbbf24"/><Arrow x1={60} y1={240} x2={px} y2={py} color="#ff7a59"/><line x1={vx} y1={vy} x2={px} y2={py} className="dash"/><text x={vx+10} y={vy-8}>x</text><text x="438" y="78">u</text><text x={px+8} y={py+18}>projᵤ(x)</text><text x="75" y="275">origin</text></Svg>
  }
  if (kind === 'pca') {
    const angle = 18 + value * .38
    const points = Array.from({ length: 15 }, (_, index) => ({ x: 160 + index * 22 + (index % 3) * 8, y: 220 - (index * 9) + ((index % 4) - 2) * 16 }))
    return <Svg>{defs}{grid}<ellipse cx="330" cy="150" rx="220" ry="58" fill="none" stroke="#a78bfa" strokeWidth="2" transform={`rotate(-${angle} 330 150)`}/>{points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="6" fill="#7dd3fc"/>)}<Arrow x1={120} y1={226} x2={530} y2={72} color="#ff7a59"/><Arrow x1={285} y1={82} x2={365} y2={232} color="#fbbf24"/><text x="530" y="66">PC1 · largest variance</text><text x="371" y="230">PC2</text><text x="55" y="42">Covariance ellipse</text></Svg>
  }
  if (kind === 'distributions' || kind === 'entropy') {
    const p = [.15 + value / 500, .55 - value / 700, .3 - value / 1000]
    const q = [.55 - value / 900, .15 + value / 700, .3 + value / 450]
    const max = .75
    return <Svg>{grid}{['A','B','C'].map((label, i) => <g key={label}><rect x={120+i*150} y={250-p[i]/max*170} width="42" height={p[i]/max*170} rx="6" fill="#5eead4"/><rect x={166+i*150} y={250-q[i]/max*170} width="42" height={q[i]/max*170} rx="6" fill="#ff7a59"/><text x={149+i*150} y="275">{label}</text></g>)}<rect x="75" y="35" width="12" height="12" fill="#5eead4"/><text x="95" y="46">P: data / target</text><rect x="260" y="35" width="12" height="12" fill="#ff7a59"/><text x="280" y="46">Q: model</text>{kind==='entropy' && <><text x="410" y="46">H(P) {entropy(p).toFixed(2)}</text><text x="410" y="72">Dₖₗ(P||Q) {kl(p,q).toFixed(2)}</text></>}</Svg>
  }
  if (kind === 'gradient') {
    const x = 140 + value * 3.5, y = 230 - Math.sin(value / 12) * 28 - value * .55
    return <Svg>{defs}<path d="M90 245 C160 20 280 300 340 135 S515 18 575 80" fill="none" stroke="#334155" strokeWidth="48" opacity=".45"/><path d="M90 245 C160 20 280 300 340 135 S515 18 575 80" fill="none" stroke="#1f2937" strokeWidth="3"/>{[0,1,2,3,4].map((n) => <ellipse key={n} cx={110+n*110} cy={190-n*19} rx={65-n*7} ry={31-n*3} fill="none" stroke="#334155" strokeWidth="2"/>)}<circle cx={x} cy={y} r="10" fill="#ff7a59"/><text x={x+16} y={y-12}>{playing ? 'updating θ' : 'θₜ'}</text><Arrow x1={x} y1={y} x2={x+35} y2={y-24} color="#fbbf24"/><text x="60" y="45">Loss contours · lower is better</text><text x="480" y="260">−∇L</text></Svg>
  }
  if (kind === 'features') {
    const activation = 35 + value * 1.6
    return <Svg>{defs}<text x="55" y="35">input pixels</text><text x="267" y="35">learned features</text><text x="490" y="35">task score</text>{[70,130,190,250].map((y,i)=><circle key={`i${i}`} cx="100" cy={y} r="14" fill="#7dd3fc"/>)}{[85,150,215].map((y,i)=><circle key={`h${i}`} cx="320" cy={y} r={i===1 ? 22 : 16} fill={i===1 ? '#ff7a59' : '#a78bfa'} opacity={i===1 ? activation/180 : .8}/>) }<circle cx="540" cy="150" r="28" fill="#5eead4"/>{[70,130,190,250].flatMap((y,i)=>[85,150,215].map((hy,j)=><line key={`${i}-${j}`} x1="114" y1={y} x2="302" y2={hy} className="connection" opacity={.25 + (i+j)%3*.2}/>))}{[85,150,215].map((y,i)=><line key={`o${i}`} x1="337" y1={y} x2="512" y2="150" className="connection" opacity={.4+i*.15}/>)}<text x="284" y="270">features become useful by lowering loss</text></Svg>
  }
  if (kind === 'embeddings') {
    const separation = value * 1.3
    const groups = [[['cat',210,145],['kitten',240,174],['tiger',185,178]],[['car',390,125],['truck',430,154],['bus',405,190]]]
    return <Svg>{grid}<circle cx={220-separation*.22} cy="165" r={78-separation*.1} fill="#a78bfa" opacity=".15"/><circle cx={405+separation*.22} cy="160" r={78-separation*.1} fill="#5eead4" opacity=".15"/>{groups.flatMap((group, gi)=>group.map(([label,x,y]) => <g key={String(label)} transform={`translate(${Number(x)+(gi===0?-separation*.22:separation*.22)} ${y})`}><circle r="11" fill={gi===0?'#a78bfa':'#5eead4'}/><text x="16" y="4">{label}</text></g>))}<line x1={250-separation*.22} y1="165" x2={375+separation*.22} y2="160" className="dash"/><text x="256" y="55">cosine similarity changes with geometry</text></Svg>
  }
  if (kind === 'reconstruction') {
    const width = Math.round(2 + value / 20)
    const pixels = Array.from({length: 25},(_,i)=>i)
    return <Svg>{defs}<text x="70" y="35">input</text><text x="285" y="35">bottleneck z ({width} dims)</text><text x="475" y="35">reconstruction</text>{pixels.map(i=><rect key={i} x={65+(i%5)*22} y={65+Math.floor(i/5)*22} width="18" height="18" fill={(i+i%3)%2?'#7dd3fc':'#ff7a59'} rx="3"/>)}<Arrow x1={190} y1={145} x2={265} y2={145}/><rect x="275" y="88" width="82" height="115" rx="16" fill="url(#latent-gradient)"/><text x="290" y="150">z</text><Arrow x1={365} y1={145} x2={445} y2={145}/>{pixels.map(i=><rect key={i} x={465+(i%5)*22} y={65+Math.floor(i/5)*22} width="18" height="18" fill={(i+i%3)%2?'#7dd3fc':'#ff7a59'} opacity={.5+width/15} rx="3"/>)}<text x="70" y="250">fidelity</text><text x="455" y="250">what does z preserve?</text></Svg>
  }
  if (kind === 'contrastive') {
    const temp = .2 + value/130
    return <Svg>{defs}<circle cx="235" cy="154" r="25" fill="#7dd3fc"/><text x="200" y="200">anchor</text><circle cx={310-value*.35} cy={90+value*.2} r="23" fill="#5eead4"/><text x={282-value*.35} y={65+value*.2}>positive</text>{[[420,75],[465,175],[385,230]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="21" fill="#f87171"/><text x={x-25} y={y+38}>negative</text></g>)}<Arrow x1="250" y1="140" x2={302-value*.35} y2={98+value*.2} color="#5eead4"/>{[[420,75],[465,175],[385,230]].map(([x,y],i)=><Arrow key={i} x1="254" y1="156" x2={x-22} y2={y} color="#f87171" dashed/>)}<text x="60" y="45">temperature τ={temp.toFixed(2)} · pull positive, discriminate alternatives</text></Svg>
  }
  if (kind === 'masking') {
    const maskCount = Math.round(4 + value/100*18)
    return <Svg>{defs}<text x="70" y="35">context (visible)</text><text x="405" y="35">target blocks (hidden)</text>{Array.from({length:25},(_,i)=>{const hidden=i<maskCount; const x=80+(i%5)*39,y=65+Math.floor(i/5)*39;return <rect key={i} x={x} y={y} width="32" height="32" rx="5" fill={hidden?'#1e293b':'#7dd3fc'} stroke={hidden?'#ff7a59':'#bae6fd'} strokeWidth="2"/>})}{Array.from({length:3},(_,i)=><rect key={i} x={420+i*55} y="125" width="42" height="42" rx="6" fill="#a78bfa"/>)}<Arrow x1="268" y1="155" x2="402" y2="155"/><text x="75" y="270">encoder never sees dark target patches</text><text x="410" y="205">predict embeddings</text></Svg>
  }
  if (kind === 'latent') {
    const noise = Math.round(value/8)
    return <Svg>{defs}<text x="70" y="35">pixel target</text><text x="286" y="35">encoder</text><text x="473" y="35">latent target</text>{Array.from({length:20},(_,i)=><rect key={i} x={75+(i%5)*24} y={75+Math.floor(i/5)*24} width="19" height="19" fill={i%5===2?'#ff7a59':(i<noise?'#f8fafc':'#7dd3fc')} stroke="#334155"/>) }<Arrow x1="215" y1="130" x2="275" y2="130"/><rect x="285" y="75" width="80" height="110" rx="16" fill="url(#latent-gradient)"/><Arrow x1="375" y1="130" x2="455" y2="130"/><circle cx="500" cy="130" r="45" fill="#a78bfa" opacity=".9"/><text x="475" y="136">ball @ t</text><text x="75" y="245">unpredictable noise: {noise} cells</text><text x="448" y="205">abstract state</text></Svg>
  }
  if (kind === 'jepa') {
    return <Svg>{defs}<rect x="55" y="75" width="145" height="130" rx="16" fill="#0f172a" stroke="#7dd3fc" strokeWidth="2"/><text x="75" y="105">context encoder</text><text x="75" y="132">visible patches</text><rect x="250" y="105" width="135" height="70" rx="16" fill="#3b1f5f" stroke="#a78bfa" strokeWidth="2"/><text x="278" y="145">predictor + position</text><rect x="435" y="55" width="150" height="72" rx="16" fill="#163c3c" stroke="#5eead4" strokeWidth="2"/><text x="458" y="87">target encoder</text><text x="463" y="110">hidden block</text><rect x="435" y="180" width="150" height="52" rx="12" fill="#351b27" stroke="#ff7a59" strokeWidth="2"/><text x="465" y="212">loss: ẑₜ ↔ zₜ</text><Arrow x1="205" y1="140" x2="243" y2="140"/><Arrow x1="385" y1="140" x2="432" y2="203"/><Arrow x1="510" y1="130" x2="510" y2="175" color="#5eead4"/><text x="65" y="265">context → predict target embedding; no pixel decoder required</text></Svg>
  }
  const action = value < 34 ? 'left' : value < 67 ? 'wait' : 'right'
  const positions = action === 'left' ? [190,150,110] : action === 'right' ? [190,270,360] : [190,190,190]
  return <Svg>{defs}<path d="M80 220H560" className="axis"/><circle cx="505" cy="220" r="24" fill="#5eead4" opacity=".25"/><text x="475" y="260">goal</text>{positions.map((x,i)=><g key={i}><circle cx={x} cy="190" r="18" fill={i===0?'#7dd3fc':i===2?'#ff7a59':'#a78bfa'}/><text x={x-20} y="158">{i===0?'zₜ':i===1?'ẑₜ₊₁':'ẑₜ₊₂'}</text>{i<2&&<Arrow x1={x+20} y1="190" x2={positions[i+1]-20} y2="190" color="#fbbf24"/>}</g>)}<text x="70" y="52">candidate action: {action}</text><text x="70" y="82">imagine rollout → score goal → execute first action → observe → replan</text><rect x="330" y="115" width="170" height="38" rx="10" fill="#1e293b"/><text x="360" y="140">dynamics F(z, a)</text></Svg>
}

const entropy = (p: number[]) => -p.reduce((total, value) => total + value * Math.log(value), 0)
const kl = (p: number[], q: number[]) => p.reduce((total, value, index) => total + value * Math.log(value / q[index]), 0)

const controls: Record<VisualKey, string> = { vectors: 'vector angle & length', pca: 'data tilt', distributions: 'distribution shift', entropy: 'model mismatch', gradient: 'starting point', features: 'feature activation', embeddings: 'cluster separation', reconstruction: 'bottleneck capacity', contrastive: 'temperature', masking: 'mask ratio', latent: 'pixel noise', jepa: 'target selection', 'world-model': 'candidate action' }
const captions: Record<VisualKey, (value: number) => string> = {
  vectors: () => 'Teal is x, gold is a reference direction u, and coral is the projection of x onto u. The dashed segment is information orthogonal to u.',
  pca: () => 'The long coral direction is PC1: it follows the greatest spread. PCA is a geometric baseline, not a guarantee of semantic factors.',
  distributions: () => 'Teal bars are the target distribution P; coral bars are a model Q. Move the control to change their mass allocation.',
  entropy: () => 'Entropy measures P’s spread. KL measures the extra cost of Q where P is the reference. They answer different questions.',
  gradient: (v) => `The point is at update position ${v}. A gradient is local information: a too-large step can still overshoot a valley.`,
  features: () => 'Connections show a composition of transformations. A hidden unit has no guaranteed human label; it becomes useful only through the loss.',
  embeddings: (v) => `The groups are separated by roughly ${Math.round(v * 1.3)} display units. Their geometry is a learned consequence of objective and data.`,
  reconstruction: () => 'A reconstruction can look faithful while its bottleneck omits the variables another task needs. Ask what z preserves, not only how x̂ looks.',
  contrastive: () => 'Contrastive training pulls the designated pair together relative to competitors. “Negative” is a training role, not a guarantee that two samples are unrelated.',
  masking: (v) => `Approximately ${Math.round(4 + v / 100 * 18)} of 25 patches are hidden. The mask policy defines the conditional prediction task.`,
  latent: () => 'Pixels contain every fluctuation; the latent target can focus on predictable state. It only helps if the encoder preserves task-relevant information.',
  jepa: () => 'The predictor joins context information and target position to estimate the target embedding. Target content must not leak to the context encoder.',
  'world-model': () => 'A world model predicts how latent state changes with action. Planning compares imagined futures, then corrects with new real observations.',
}
