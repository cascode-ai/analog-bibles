# 详细步骤 - G424

共模输入范围的下限由尾电流管退出有源（饱和）区决定，上限由输入管退出饱和区决定。由平方律计算各过驱动电压，下限由尾节点电压求出，上限由折叠节点（$M_1$ 的漏极）电压求出，后者由共源共栅管 $M_{1A}$ 决定（同时校验 $M_{11}$、$M_{12}$ 保持在有源区）。只有 $V_{t1}=V_{t2}$ 改变，其余器件参数与偏置电流均与原设计相同。

### 第 1 步 — 过驱动电压

在无体效应的平方律饱和区模型下，$|I_D|=\tfrac12k'(W/L_{\text{eff}})|V_{ov}|^2$。每个晶体管由 $m$ 个单位器件并联而成，总宽长比 $W/L_{\text{eff}}=m\cdot(40\ \mu\mathrm m/0.3\ \mu\mathrm m)=(400/3)m\approx133.3m$，故 $|V_{ov}|=\sqrt{2|I_D|/[k'(400/3)m]}$：

$$
V_{ov1}=\sqrt{\frac{2(2.0\ \mathrm{mA})}{(170\ \mu\mathrm{A/V^2})(10)(400/3)}}=\sqrt{\frac{3}{170}}\ \mathrm V\approx 0.1328\ \mathrm V\quad(\approx 0.133\ \mathrm V),
$$

$$
|V_{ov1A}|=\sqrt{\frac{2(2.4\ \mathrm{mA})}{(45\ \mu\mathrm{A/V^2})(24)(400/3)}}=\sqrt{\frac{1}{30}}\ \mathrm V\approx 0.1826\ \mathrm V\quad(\approx 0.183\ \mathrm V).
$$

保留未舍入的中间值以便后续求和，各相关器件的过驱动电压汇总如下：

| 器件 | $m$ | $\lvert I_D\rvert$ | $k'$ | $\lvert V_{ov}\rvert$ |
|---|---|---|---|---|
| $M_1$、$M_2$ | 10 | 2.0 mA | 170 μA/V² | 0.1328 V（≈ 0.133 V） |
| $M_5$、$M_6$ | 10 | 2.0 mA | 170 μA/V² | 0.1328 V（≈ 0.133 V） |
| $M_{1A}$、$M_{2A}$ | 24 | 2.4 mA | 45 μA/V² | 0.1826 V（≈ 0.183 V） |
| $M_{11}$、$M_{12}$ | 44 | 4.4 mA | 45 μA/V² | 0.1826 V（≈ 0.183 V） |

### 第 2 步 — 下限：尾电流管处于饱和边缘

在共模输入 $V_{i1}=V_{i2}=V_{IC}$ 下，尾节点比共模输入低一个 $V_{GS1}$：$V_{\text{tail}}=V_{IC}-V_{t1}-V_{ov1}$。并联的两个尾电流管 $M_5$、$M_6$（源极接地）具有相同的 $m=10$ 与 $I_D=2.0\ \text{mA}$，因此过驱动电压相同（$V_{ov5}=V_{ov6}=0.1328\ \text{V}$），二者在 $V_{\text{tail}}\ge V_{ov5}$ 时同时保持有源：

$$
V_{IC(\min)}=V_{t1}+V_{ov1}+V_{ov5}=0.3\ \mathrm V+0.1328\ \mathrm V+0.1328\ \mathrm V\approx 0.566\ \mathrm V\approx 0.57\ \mathrm V.
$$

### 第 3 步 — 上限：输入管处于饱和边缘

$M_1$ 的漏极是折叠节点，同时连接 $M_{11}$ 的漏极与 PMOS 共源共栅管 $M_{1A}$ 的源极（KCL：$I_{D11}=4.4\ \text{mA}=I_{D1}+I_{D1A}=2.0\ \text{mA}+2.4\ \text{mA}$）。$M_{1A}$ 处于有源区时，其源极比栅极 $V_{BiasC}=1.0\ \text{V}$ 高一个 $|V_{GS1A}|$：

$$
V_{D1}=V_{S1A}=V_{BiasC}+|V_{t1A}|+|V_{ov1A}|=1.0\ \mathrm V+0.50\ \mathrm V+0.1826\ \mathrm V\approx 1.683\ \mathrm V.
$$

校核顶层 PMOS 电流源 $M_{11}$、$M_{12}$ 在该折叠节点电压下是否保持有源：

$$
V_{SD11}=V_{DD}-V_{S1A}=2.0\ \mathrm V-1.6826\ \mathrm V\approx 0.317\ \mathrm V>|V_{ov11}|\approx 0.183\ \mathrm V,
$$

故 $M_{11}$、$M_{12}$ 充分保持在饱和区，在 $M_1$、$M_2$ 保持有源时将 $V_{D1}$ 维持恒定。$M_1$ 在 $V_{DS1}\ge V_{ov1}=V_{GS1}-V_{t1}$ 时保持有源，消去 $V_{S1}$ 即得 $V_{G1}\le V_{D1}+V_{t1}$：

$$
V_{IC(\max)}=V_{D1}+V_{t1}=1.6826\ \mathrm V+0.3\ \mathrm V\approx 1.983\ \mathrm V\approx 1.98\ \mathrm V.
$$

### 第 4 步 — 结果与比较

$$
0.57\ \mathrm V\le V_{IC}\le 1.98\ \mathrm V\qquad(0.566\ \mathrm V\le V_{IC}\le 1.983\ \mathrm V).
$$

原设计 $V_{t1}=0.50\ \text{V}$ 时，同样的表达式给出 $0.766\ \text{V}\approx 0.77\ \text{V}$ 到 $2.183\ \text{V}\approx 2.18\ \text{V}$。将输入对管阈值降低 $0.2\ \text{V}$，使整个范围下移 $0.2\ \text{V}$，宽度不变（$1.9826-0.5657\approx 1.417\ \text{V}\approx 1.42\ \text{V}$）；上端现在由原本高于 $V_{DD}$ 降至略低于 $V_{DD}=2\ \text{V}$，下端则更接近地。
