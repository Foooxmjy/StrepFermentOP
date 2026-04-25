const NODE_PROMPTS = {
  stability: {
    tag: "步骤 01 · 准备阶段",
    title: "菌株选择与稳定性验证",
    prompt: `你是一位链霉菌分子生物学和天然产物化学专家，正在撰写一份实用的链霉菌发酵优化手册（非遗传改造路线）。请用中文，为"菌株选择与稳定性验证"这一步骤撰写详细的操作指南。

涵盖以下内容：
1. 为什么稳定性验证是优化的必要前提（链霉菌基因组不稳定性的特点）
2. 甘油菌制备的标准化方法（孢子vs菌丝体甘油菌）
3. 传代稳定性测试流程（重复次数、CV计算、判断阈值）
4. 不稳定菌株的处理策略

格式要求：用 ### 小标题分节，关键参数用**粗体**，数据用表格呈现，保持实用简洁风格。不要有开场白或总结段落。`
  },
  seed_media: {
    tag: "步骤 02 · 准备阶段",
    title: "种子培养基选择",
    prompt: `你是一位链霉菌发酵专家，正在撰写实用的链霉菌发酵优化手册。请用中文，为"种子培养基选择"这一步骤撰写详细操作指南。

涵盖：
1. 种子培养的目的（控制接种比例和生长一致性）
2. 常用培养基对比：TSB、TSBY（3%胰蛋白胨大豆肉汤、10.3%蔗糖、0.5%酵母提取物）、2×YT、YEME各自的特点和适用场景
3. 接种来源选择：孢子接种 vs 菌丝接种的比较（以实际OD600数据说明）
4. 蔗糖在TSBY中的特殊作用（渗透保护，菌丝聚集形态）
5. 种子培养终点的判断标准

格式：### 小标题，关键数值**粗体**，表格对比，简洁实用。`
  },
  inoculation: {
    tag: "步骤 03 · 准备阶段",
    title: "接种比例矩阵设计",
    prompt: `你是一位链霉菌发酵专家，请用中文为"接种比例矩阵设计"撰写实用操作指南。

涵盖：
1. 接种比例对发酵结果的影响机制
2. 矩阵设计逻辑：典型梯度范围（1:1000到1:50 v/v），种子来源（孢子悬液vs液体种子）
3. 评判指标：OD600在24h和48h的测定方法，判断阈值
4. 从接种比例矩阵到确定最优比例的决策流程
5. 以链霉菌实际案例说明：液体种子1:100接种与孢子1:1000接种的对比

格式：### 小标题，数据表格，关键参数**粗体**，实操简洁。`
  },
  timecourse: {
    tag: "步骤 04a · 筛选阶段（并行）",
    title: "发酵时间轴建立",
    prompt: `你是一位链霉菌天然产物专家，请用中文为"发酵时间轴建立"撰写操作指南。

涵盖：
1. 为什么链霉菌次级代谢产物产量随时间变化（初级代谢→次级代谢的转换）
2. 时间轴实验设计：取样频率、取样方法（等分法vs离心法）
3. 监测指标：生物量（OD600或干重）、目标产物（LC-MS或NMR）、pH变化
4. 典型的链霉菌次级代谢时间曲线特征（产量峰值通常在何时出现，之后的降解规律）
5. 时间轴数据如何指导后续优化（确定最优收获时间点）

格式：### 小标题，**粗体**关键参数，表格，简洁实用。`
  },
  cn_screen: {
    tag: "步骤 04b · 筛选阶段（并行）",
    title: "碳氮源单因素筛选",
    prompt: `你是一位链霉菌发酵专家，请用中文为"碳氮源单因素筛选"撰写操作指南。

涵盖：
1. 碳源对链霉菌次级代谢的影响：碳分解代谢物阻遏（CCR）机制，葡萄糖 vs 甘油 vs 蔗糖 vs 可溶性淀粉各自的特点
2. 氮源对次级代谢的影响：有机氮（酵母粉、蛋白胨）vs 无机氮（硫酸铵）的比较，供应商批次差异问题
3. 单因素实验设计：固定其他条件、单独替换碳源或氮源的具体操作
4. 结果判断标准：以LC-MS峰面积为主要指标
5. 常见坑：高磷浓度对次级代谢的阻遏，酵母粉批次差异的处理

格式：### 小标题，对比表格，**粗体**关键点，简洁。`
  },
  media_opt: {
    tag: "步骤 05 · 筛选阶段",
    title: "生产培养基组分优化",
    prompt: `你是一位链霉菌发酵专家，请用中文为"生产培养基组分优化"撰写操作指南。

涵盖：
1. 磷酸盐浓度优化：PhoP/PhoR双组分系统，高磷阻遏机制，低磷培养基（<1mM）对沉默BGC的激活
2. 微量金属离子：铁离子（低铁条件激活铁载体合成），镁离子（细胞膜稳定），对次级代谢的具体影响和优化范围
3. 渗透压调节：蔗糖浓度对菌丝形态的影响
4. 如何设计组分优化的实验矩阵（单因素→正交设计）
5. 组分优化后的培养基验证：重现性测试

格式：### 小标题，**粗体**关键参数，浓度范围表格，简洁实用。`
  },
  physical: {
    tag: "步骤 06a · 优化阶段（并行）",
    title: "物理参数优化",
    prompt: `你是一位链霉菌发酵专家，请用中文为"物理参数优化"撰写操作指南。

涵盖：
1. 摇床转速：溶氧（DO）与菌丝剪切力之间的平衡，典型范围180-250 rpm，不同烧瓶规格的影响
2. 装液量：装液量与溶氧的关系，100mL/500mL烧瓶作为标准的理由
3. 烧瓶规格选择：平底vs挡板烧瓶对溶氧的影响
4. 培养温度：链霉菌最适温度范围（25-30°C），温度对生长速率vs产物合成的权衡
5. 光照条件：某些色素类次级代谢产物需要避光培养

格式：### 小标题，参数范围表格，**粗体**关键数值，简洁。`
  },
  inducer: {
    tag: "步骤 06b · 优化阶段（并行）",
    title: "诱导因子与前体补充",
    prompt: `你是一位链霉菌次级代谢专家，请用中文为"诱导因子与前体补充"撰写操作指南。

涵盖：
1. N-乙酰葡糖胺（GlcNAc）：浓度范围（1-5mM），作用机制（模拟营养限制），添加时机
2. 丁内酯类信号分子（如A因子）：对特定菌株的激活效果，局限性（成本、菌株特异性）
3. 特异性前体补充：以含氟天然产物为例（氟化物如KF的添加），前体种类和浓度优化
4. 添加时机的重要性：接种时添加 vs 生长中期添加的效果差异
5. 前体补充实验的设计：浓度梯度矩阵，毒性判断

格式：### 小标题，**粗体**关键浓度，时机表格，简洁实用。`
  },
  batch_shake: {
    tag: "步骤 07 · 优化阶段",
    title: "批量摇瓶发酵验证",
    prompt: `你是一位链霉菌发酵优化专家，请用中文为"批量摇瓶发酵验证"撰写操作指南。

涵盖：
1. 从单因素筛选到多因素组合：正交设计 vs 响应面法（Box-Behnken）的选择逻辑
2. 正交实验设计举例：以L9(3^4)正交表为例，说明因素水平的设置
3. 批量发酵的操作规范：同一批次甘油菌，平行组数，误差控制
4. 重现性验证标准：CV < 20%为合格，验证批次数要求
5. 数据分析：产量与参数的相关性，确定最优条件组合

格式：### 小标题，**粗体**关键指标，实验设计表格，简洁。`
  },
  decision: {
    tag: "决策关口",
    title: "进入发酵罐前的质量关口",
    prompt: `你是一位发酵工艺专家，请用中文解释链霉菌发酵优化中"进入发酵罐前质量关口"的重要性和判断标准。

涵盖：
1. 为什么需要这个决策关口（发酵罐机时成本vs摇瓶成本）
2. 进入发酵罐的准入标准：产量阈值如何设定，重现性要求（CV和批次数）
3. 如果不达标，返回哪个步骤的判断逻辑（培养基问题 vs 物理参数问题的区分）
4. 常见的"假达标"陷阱（单次高产量不代表稳定重现）
5. 记录要求：进入放大阶段前需要存档的数据

格式：### 小标题，**粗体**关键标准，判断流程表格，简洁实用。`
  },
  fermenter: {
    tag: "步骤 08 · 放大阶段",
    title: "小型发酵罐放大",
    prompt: `你是一位生物反应器工程专家，请用中文为链霉菌"小型发酵罐放大"撰写操作指南。

涵盖：
1. 放大的核心挑战：kLa（体积传质系数）的维持，搅拌剪切力对链霉菌菌丝的损伤
2. DO控制策略：级联控制（转速→气体流量→纯氧），DO设定值（通常30-50% air saturation）
3. pH控制：链霉菌发酵典型的pH漂移，酸碱补加策略
4. 补料策略：分批补料（fed-batch）的判断时机，碳源耗尽的在线检测
5. 取样方案：取样频率，防污染操作要点
6. 与摇瓶结果的放大比较：如何判断放大是否成功

格式：### 小标题，**粗体**关键参数，操作参数表格，简洁实用。`
  },
  lcms: {
    tag: "步骤 09 · 全程监测",
    title: "LC-MS 代谢产物追踪与定量",
    prompt: `你是一位天然产物分析化学家，请用中文为链霉菌发酵"LC-MS代谢产物追踪与定量"撰写操作指南。

涵盖：
1. 取样节点设计：从发酵液取样到LC-MS进样的标准化流程（离心、有机溶剂提取比例）
2. 目标化合物定量方法：外标法 vs 内标法，何时选择哪种
3. 快速筛查 vs 精确定量的LC-MS方法切换（全扫描 vs 靶向MRM）
4. 发酵液基质干扰的处理：SPE预处理是否必要的判断
5. 数据解读：如何从LC-MS数据判断产量趋势，以及代谢谱的变化给出的优化提示

格式：### 小标题，**粗体**关键参数，流程表格，简洁实用。`
  }
};

let currentNode = null;
let isGenerating = false;
let abortController = null;

function selectNode(el) {
  if (isGenerating) {
    abortController && abortController.abort();
  }

  document.querySelectorAll('.pipeline-node, .decision-node').forEach(n => n.classList.remove('active'));
  el.classList.add('active');

  const nodeKey = el.dataset.node;
  currentNode = nodeKey;
  loadNodeContent(nodeKey);
}

async function loadNodeContent(nodeKey) {
  const nodeData = NODE_PROMPTS[nodeKey];
  if (!nodeData) return;

  document.getElementById('detail-placeholder').style.display = 'none';
  const content = document.getElementById('detail-content');
  content.style.display = 'block';

  document.getElementById('detail-tag').textContent = nodeData.tag;
  document.getElementById('detail-title').textContent = nodeData.title;

  const body = document.getElementById('detail-body');
  body.innerHTML = '<span class="cursor"></span>';

  const hint = document.getElementById('generating-hint');
  hint.textContent = '正在生成...';

  isGenerating = true;
  abortController = new AbortController();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        stream: true,
        messages: [{ role: 'user', content: nodeData.prompt }]
      }),
      signal: abortController.signal
    });

    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullText = '';

    body.innerHTML = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') continue;
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
              fullText += parsed.delta.text;
              body.innerHTML = renderMarkdown(fullText) + '<span class="cursor"></span>';
              body.scrollIntoView({ block: 'nearest' });
            }
          } catch {}
        }
      }
    }

    body.innerHTML = renderMarkdown(fullText);
    hint.textContent = '生成完成';
    setTimeout(() => { hint.textContent = ''; }, 2000);

  } catch (err) {
    if (err.name === 'AbortError') {
      body.innerHTML = renderMarkdown(body.innerText || '') + '<br><em style="color:var(--text-dim)">已中断</em>';
    } else {
      body.innerHTML = `<p style="color:var(--coral)">生成失败：${err.message}</p><p style="color:var(--text-dim);font-size:0.8rem;margin-top:0.5rem">请确认已在 js/app.js 中配置 API Key，或检查网络连接。</p>`;
    }
    hint.textContent = '';
  }

  isGenerating = false;
}

function renderMarkdown(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^\| (.+) \|$/gm, (match) => {
      const cells = match.split('|').filter(c => c.trim());
      return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
    })
    .replace(/(<tr>.*<\/tr>\n?)+/gs, (rows) => {
      const rowArr = rows.trim().split('\n').filter(r => r.includes('<tr>'));
      if (rowArr.length === 0) return rows;
      const header = rowArr[0].replace(/<td>/g, '<th>').replace(/<\/td>/g, '</th>');
      const body = rowArr.slice(2).join('\n');
      return `<table><thead>${header}</thead><tbody>${body}</tbody></table>`;
    })
    .replace(/^---$/gm, '<hr style="border:none;border-top:1px solid var(--border);margin:1rem 0">')
    .replace(/^\- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/gs, '<ul>$&</ul>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hHuUoOtTlL])(.+)$/gm, (line) => {
      if (line.trim() && !line.startsWith('<')) return `<p>${line}</p>`;
      return line;
    })
    .replace(/<p><\/p>/g, '');
}

function regenerate() {
  if (currentNode) {
    loadNodeContent(currentNode);
  }
}
