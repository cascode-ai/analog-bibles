# 详细步骤 - A367

由给定的器件数据计算跨导和各节点电容，再求输出极点（用密勒极点分裂公式）以及镜像节点和共源共栅源极处的高阶极点 $g_m/C$。取 $GB=g_{m1}/C_c$，相位裕度由这些极点与右半平面零点在 GB 处的相移之和得到。减小 $C_c$ 会提高 GB，但使其更接近输出极点，所以 60° 条件决定了可用的最小 $C_c$。

### 第 1 步 — 跨导

用 $g_m=\sqrt{2K'(W/L)I_D}$：

| 器件 | W/L | $I_D$ | $g_m$ |
|---|---|---|---|
| M1 | 7.18 | 10 µA | 125.7 µS |
| M6 | 12.8 | 20 µA | 160 µS |
| M8 | 1 | 20 µA | 66.3 µS |
| M14 | 22.85 | 314 µA | 1256 µS |

### 第 2 步 — 节点电容

用 $C_{gs}=\tfrac23WLC_{ox}+\mathrm{CGSO}\cdot W$、$C_{gd}=\mathrm{CGDO}\cdot W$，零偏结电容 $C_{bd}=CJ(2\ \mu\mathrm m\cdot W)+CJSW(2W+4\ \mu\mathrm m)$。以 p 沟道 M13（$W=201\ \mu$m）为代表性代入：

$$
C_{db13}=(560\ \mu\mathrm{F/m^2})(402\times10^{-12}\ \mathrm{m^2})+(350\ \mathrm{pF/m})(406\ \mu\mathrm m)=225+142=367\ \mathrm{fF}.
$$

其余各项同样计算：

| 节点 | 组成（fF） | 合计 |
|---|---|---|
| 输出 | $C_L$ = 10 pF，$C_{db14}$ 54，$C_{db13}$ 367，$C_{gd13}$ 44 | $C_{out}$ ≈ 10.47 pF |
| 第一级输出（M14 栅极） | $C_{gs14}$ 42.7，$C_{db7}$ 24.7，$C_{gd7}$ 2.8，$C_{db9}$ 3.8，$C_{gd9}$ 0.2 | $C_I$ ≈ 74 fF |
| 镜像节点（M6 漏极、M8 与 M9 栅极） | $C_{gs8}+C_{gs9}$ 3.7，$C_{db8}$ 3.8，$C_{db6}$ 24.7，$C_{gd6}$ 2.8 | ≈ 35 fF |
| M6（或 M7）源极 | $C_{gs6}$ 23.9，$C_{sb6}$ 24.7，$C_{db3}$ 36.3，$C_{gd3}$ 4.2，$C_{db1}$ 18.0，$C_{gd1}$ 1.6 | ≈ 109 fF |

注意，[图 1] 中从 M7 与 M9 漏极连向 $C_c$ 和 M14 栅极的水平信号线跨越（而非连接）竖直的 $R_1$–M10 导线：M12–M11–$R_1$–M10 是独立的低压共源共栅偏置支路（$I_{10}R_1 = 20\ \mu\mathrm{A}\times 12.5\ \mathrm{k}\Omega = 0.25\ \mathrm{V} = V_{ON}$），因此 M10 不计入 $C_I$。

### 第 3 步 — $C_c=2$ pF 时的极点和零点

采用密勒补偿时，输出极点为

$$
p_2\approx-\frac{g_{m14}C_c}{C_IC_{out}+C_c(C_I+C_{out})}=-\frac{(1256\ \mu\mathrm S)(2\ \mathrm{pF})}{(74\ \mathrm{fF})(10.47\ \mathrm{pF})+(2\ \mathrm{pF})(10.54\ \mathrm{pF})}=-1.15\times10^8\ \mathrm{rad/s}\ (18.3\ \mathrm{MHz}),
$$

接近 $g_{m14}/C_L$（20 MHz）。高阶极点由各节点上器件的 $1/g_m$ 电阻决定：

$$
p_3\approx-\frac{g_{m8}}{35\ \mathrm{fF}}=-1.9\times10^9\ \mathrm{rad/s}\ (300\ \mathrm{MHz}),\qquad
p_6\approx-\frac{g_{m6}}{109\ \mathrm{fF}}=-1.47\times10^9\ \mathrm{rad/s}\ (230\ \mathrm{MHz}).
$$

若只计 $C_{gs6} = 23.9$ fF，共源共栅源极极点位于 $6.7\times10^9$ rad/s（1.1 GHz），若仅计沟道电容 $\tfrac23WLC_{ox}$ 则位于 $7.6\times10^9$ rad/s（1.2 GHz）；结电容使它降低近五倍。右半平面零点为 $z=g_{m14}/C_c=6.28\times10^8$ rad/s（100 MHz）。

### 第 4 步 — 2 pF 设计的相位裕度

$GB=g_{m1}/C_c=6.28\times10^7$ rad/s（10.0 MHz），且对任意 $C_c$ 都有 $GB/z=g_{m1}/g_{m14}=0.1$；M1–M6 与 M2–M7 构成对称并联的差分通道，对差模信号共用一个位于 $p_6$ 的共源共栅源极极点：

$$
PM=90^\circ-\tan^{-1}\frac{GB}{|p_2|}-\tan^{-1}\frac{GB}{z}-\tan^{-1}\frac{GB}{|p_3|}-\tan^{-1}\frac{GB}{|p_6|}
=90-28.7-5.7-1.9-2.4\approx51.3^\circ\ (\approx 51^\circ),
$$

若保守地将 M7 源极处的极点作为第二个相同极点计入，则约为 49°。因此 2 pF 的设计已经达不到 60°。

### 第 5 步 — 60° 相位裕度下的最大 GB

增大 $C_c$ 会降低 $GB=g_{m1}/C_c$，而 $p_2$ 仅略微升高（由 2 pF 时的 18.3 MHz 升至 2.8 pF 时的 18.5 MHz，保持在 $g_{m14}/C_L$ 附近），$GB/z$ 保持为 0.1。由第 4 步的相位裕度表达式解 $PM=60^\circ$：

$$
C_c\approx2.8\ \mathrm{pF}\ (2.79\ \mathrm{pF}),\qquad GB=\frac{g_{m1}}{C_c}\approx7.1\text{–}7.2\ \mathrm{MHz}\ (7.16\ \mathrm{MHz}),
$$

此时 $90^\circ - 21.2^\circ - 5.7^\circ - 1.4^\circ - 1.7^\circ = 60.0^\circ$（若在该公式中保守地计入两个 $p_6$ 极点，则需 $C_c\approx3.0$ pF、$GB\approx6.7$ MHz）。

采用更精细的模型会使所需 $C_c$ 略微减小，原因有三：实际单位增益交越频率 $\omega_u$ 低于 $g_{m1}/C_c$；仅一半差分信号经过 M8–M9 电流镜（形成位于 $p_3$ 与 $2p_3$ 的极零点偶极子）；各晶体管的有限输出电阻 $r_o = 1/(\lambda I_D)$ 使 $|p_2|$ 略微升高并使实际交越频率略微下降：

- **零极点模型实际交越频率（$r_o\to\infty$）：**在满足 $|H(j\omega_u)|=1$ 的交越频率 $\omega_u$ 处计算相位，单极点 $p_3$ 模型给出 $C_c\approx2.57$ pF（$GB=g_{m1}/C_c\approx7.8$ MHz，实际 $f_u\approx7.3$ MHz），计入镜像极零点偶极子则给出 $C_c\approx2.48$ pF（$GB\approx8.1$ MHz，$f_u\approx7.5$ MHz）；若保守计入两个 $p_6$ 极点则给出 $C_c\approx2.80$ pF、$GB\approx7.15$ MHz。
- **完整小信号节点分析（计入所有有限 $r_o$ 与寄生电容）：**计入各管 $r_o=1/(\lambda I_D)$ 与精确镜像偶极子，并在实际单位增益交越频率（$f_u\approx7.7$ MHz）处求相位，在 $C_c\approx2.3$ pF（$2.29$ pF）时达到 60° 相位裕度，名义 $GB=g_{m1}/C_c\approx8.7$ MHz（若在 SPICE/节点分析中同时计入 M10–M12–$R_1$ 偏置节点的有限阻抗，则 $C_c\approx2.4$ pF，$GB\approx8.4$–8.5 MHz，$f_u\approx7.4$–7.6 MHz）。

汇总上述各模型的结果：

| 物理量 | 数值 |
|---|---|
| 输出极点 | ≈ −1.15×10⁸ rad/s（2 pF 时 18.3 MHz） |
| 镜像极点（M8–M9） | ≈ −1.9×10⁹ rad/s（300 MHz） |
| 共源共栅源极极点（M6、M7） | ≈ −1.5×10⁹ rad/s（230 MHz） |
| 60° 所需 $C_c$ | ≈ 2.3–2.8 pF（手算公式 2.8 pF；完整小信号分析 2.3 pF） |
| 新的 GB（$g_{m1}/C_c$） | ≈ 7.1–8.7 MHz（实际交越频率 ≈ 7.3–7.7 MHz） |

改变 $C_c$ 不能使 GB 超过 10 MHz。高阶极点是 GB 的 25–40 倍，只消耗几度相位；起约束作用的是输出极点 $p_2\approx g_{m14}/C_L\approx20$ MHz，原设计的 $g_{m14}=10g_{m1}$、$C_c=0.2C_L$ 正是为此而选。要得到更大的 GB 需要更大的 $g_{m14}$，即更大的输出级电流，而不是更小的 $C_c$。
