# 详细步骤 - G170

先搭出第一级的互补形式，再要求输出节点两侧叠接的两个器件都保持有源，$|V_{DS}|\ge|V_{ov}|$，从而求出输出上下限。下限与 $V_{IC}$ 有关，因此应把 $V_{IC}$ 放到尾电流管允许的最低值，使摆幅最大。

### 第 1 步 — 电路结构

- 尾电流：n 沟道 $M_5$ 接在 $-V_{SS}$ 与公共源极节点 S 之间，偏置为电流源，流过总电流 $I_{D5}=I_{D1}+I_{D2}+I_C$。
- 输入对：n 沟道 $M_1$、$M_2$，源极接 S，栅极分别接两个输入端。
- 共源共栅管：n 沟道 $M_{1A}$、$M_{2A}$ 叠在 $M_1$、$M_2$ 的漏极上。它们的公共栅极 GA 是二极管连接的 n 沟道管 $M_9$ 的漏极；该管源极接 S，由来自 $V_{DD}$ 的 $I_C$ 供电，故 $V_{GA}=V_S+V_{GS9}$。为了使 $M_1$、$M_2$ 工作在有源区边缘（$V_{DS1}=V_{DS2}=V_{ov}$），需有 $V_{S,1A}=V_{S,2A}=V_S+V_{ov}$，从而 $V_{GA}=V_S+V_{ov}+(V_t+V_{ov})=V_S+V_t+2V_{ov}$，即 $V_{GS9}=V_t+2V_{ov}=1.4\ \mathrm{V}$（$V_{ov9}=2V_{ov}=0.4\ \mathrm{V}$，这正是题目规定除 $M_9$ 外其余器件 $|V_{ov}|=0.2\ \mathrm{V}$ 的原因）。
- 负载：接 $V_{DD}$ 的 p 沟道高摆幅共源共栅电流镜。$M_3$、$M_4$（源极接 $V_{DD}$）的栅极接电流镜输入节点 X（即 $M_{3A}$ 与 $M_{1A}$ 的漏极），故 $V_X=V_{DD}-|V_t|-|V_{ov}|=V_{DD}-1.2\ \mathrm{V}$；$M_{3A}$、$M_{4A}$ 的栅极接单独的偏置电压 $V_{BP}=V_{DD}-|V_t|-2|V_{ov}|=V_{DD}-1.4\ \mathrm{V}$，使 $M_3$、$M_4$ 工作在 $V_{SD}=|V_{ov}|=0.2\ \mathrm{V}$。在输入侧，$V_{SD,3A}=(V_{DD}-0.2\ \mathrm{V})-(V_{DD}-1.2\ \mathrm{V})=|V_t|=1.0\ \mathrm{V}\ge|V_{ov}|$，确认 $M_{3A}$ 保持有源。
- 输出：$M_{2A}$ 与 $M_{4A}$ 漏极相连的节点。

![采用 n 沟道输入对管与高摆幅 p 沟道共源共栅电流镜的套筒式共源共栅运放原理图及输出摆幅随共模输入变化曲线](/q/G170/solution-01.zh.svg)

### 第 2 步 — 输出上限

高摆幅偏置使 $M_{4A}$ 的源极位于 $V_{D4}=V_{DD}-|V_{ov}|=V_{DD}-0.2\ \mathrm{V}$。$M_{4A}$ 保持有源的条件为 $V_{SD,4A}\ge|V_{ov}|$：

$$
V_O\le V_{DD}-|V_{ov}|-|V_{ov}|=V_{DD}-2|V_{ov}|=V_{DD}-0.4\ \mathrm{V} .
$$

式中不含阈值，因为电流镜的栅源压降不在输出通路上；该上限与 $V_{IC}$ 无关。

### 第 3 步 — 输出下限与 $V_{IC}$ 的关系

两输入端都处于 $V_{IC}$（且忽略体效应）时，每个输入管导通且 $V_{GS}=V_t+V_{ov}=1.2\ \mathrm{V}$，故

$$
V_S=V_{IC}-V_t-V_{ov}=V_{IC}-1.2\ \mathrm{V} .
$$

$M_9$ 与 $I_C$ 对任何 $V_{IC}$ 都使 $M_1$、$M_2$ 处于有源区边缘（此时 $V_{GA}=V_S+1.4\ \mathrm{V}=V_{IC}+0.2\ \mathrm{V}$），因此 $M_{2A}$ 的源极为 $V_{D2}=V_S+V_{ov}=V_{IC}-V_t=V_{IC}-1.0\ \mathrm{V}$。$M_{2A}$ 保持有源的条件为 $V_{DS,2A}\ge V_{ov}$：

$$
V_O\ge V_{IC}-1.0\ \mathrm{V}+0.2\ \mathrm{V}=V_{IC}-V_t+V_{ov}=V_{IC}-0.8\ \mathrm{V} .
$$

因此输出范围为 $V_{IC}-0.8\ \mathrm{V}\le V_O\le V_{DD}-0.4\ \mathrm{V}$，峰峰值摆幅为

$$
\Delta V_O(V_{IC})=(V_{DD}-2|V_{ov}|)-(V_{IC}-V_t+V_{ov})=V_{DD}-V_{IC}+V_t-3|V_{ov}|=V_{DD}-V_{IC}+0.4\ \mathrm{V},
$$

随 $V_{IC}$ 降低而线性增大。

### 第 4 步 — 最佳共模输入及相应摆幅

$V_{IC}$ 不能无限降低：尾电流管（tail transistor）$M_5$ 需要 $V_{DS5}=V_S-(-V_{SS})=V_S+V_{SS}\ge V_{ov}$，即

$$
V_{IC}-V_t-V_{ov}+V_{SS}\ge V_{ov}
\;\Rightarrow\;
V_{IC}\ge -V_{SS}+V_t+2V_{ov}=-V_{SS}+1.4\ \mathrm{V} .
$$

为完整起见，$V_{IC}$ 的上界由 $M_{1A}$ 相对于节点 X（$V_X=V_{DD}-1.2\ \mathrm{V}$）决定：$V_{DS,1A}=V_X-V_{D1}=(V_{DD}-1.2\ \mathrm{V})-(V_{IC}-1.0\ \mathrm{V})\ge 0.2\ \mathrm{V}$，即 $V_{IC}\le V_{DD}-2|V_{ov}|=V_{DD}-0.4\ \mathrm{V}$（只要 $V_{DD}+V_{SS}\ge 1.8\ \mathrm{V}$，该上界便高于下界，不限制最大摆幅）。

因此最佳值就是允许的最低值 $V_{IC}=-V_{SS}+1.4\ \mathrm{V}$。此时最小输出为

$$
V_{O,\min}=-V_{SS}+1.4\ \mathrm{V}-0.8\ \mathrm{V}=-V_{SS}+0.6\ \mathrm{V},
$$

恰好是 $M_5$、$M_2$、$M_{2A}$ 上各一个过驱动电压。输出范围为 $-V_{SS}+0.6\ \mathrm{V}\le V_O\le V_{DD}-0.4\ \mathrm{V}$，峰峰值摆幅为

$$
\Delta V_{O,\max}=(V_{DD}-0.4\ \mathrm{V})-(-V_{SS}+0.6\ \mathrm{V})=V_{DD}+V_{SS}-5|V_{ov}|=V_{DD}+V_{SS}-1.0\ \mathrm{V},
$$

比总电源电压少五个过驱动电压。例如 ±1.5 V 电源下，最佳共模输入为 $V_{IC,\mathrm{opt}}=-0.1\ \mathrm{V}$，输出范围为 $-0.9\ \mathrm{V}\le V_O\le 1.1\ \mathrm{V}$，峰峰值摆幅为 2.0 V。
