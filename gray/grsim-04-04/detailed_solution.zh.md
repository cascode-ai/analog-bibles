# 详细步骤 - grsim-04-04

向 $Q_2$ 的集电极注入小信号测试电流 $i_t$，跟踪其分流路径。$Q_2$ 的基极电流一部分经 $R_1$ 返回交流地，另一部分沿二极管叠接 $Q_4$–$Q_3$ 向下流；向下流的部分被 $Q_3$–$Q_1$ 镜像到 $Q_2$ 的发射极。这种部分反馈决定了 $Q_2$ 的 $\beta_0$ 有多少用于提升 $r_{o2}$。随后在 $V_{CC} = 5\ \mathrm{V}$、$I_{IN} = 0$、$R_1 = 10\ \mathrm{k\Omega}$ 下计算直流偏置与 $R_o$，分别估算直流电流拐点与小信号 $R_o$ 跌落对应的最低 $V_{OUT}$，并用 ngspice 验证 $R_o$、$\beta_F$ 灵敏度及大信号 $I_{OUT}$–$V_{OUT}$ 特性曲线。

### 第 1 步 — 小信号模型

在小信号等效电路中，理想直流输入电流源 $I_{IN}$ 无论其直流值是否为零均作开路处理，因此上部基极节点 $n$（$Q_2$ 基极与 $Q_4$ 集基极）到交流地（$V_{CC}$）之间只剩 $R_1$。从节点 $n$ 经两个二极管接法晶体管 $Q_4$、$Q_3$ 到地（$\beta_0 \gg 1$ 时 $Q_1$ 基极对节点 $m$ 的分流可忽略），二极管叠接的小信号电阻为

$$
r_d = \frac{1}{g_{m4}} + \frac{1}{g_{m3}} \approx \frac{2}{g_m}.
$$

$Q_3$–$Q_1$ 构成单位增益电流镜，故 $Q_1$ 的受控集电极电流等于沿二极管叠接向下流的电流 $i_d$（误差为 $1 + 2/\beta_0$ 量级）。保留 $Q_2$ 的输出电阻 $r_{o2}$。对于 $Q_1$ 的输出电阻 $r_{o1}$，注意到 $Q_2$ 发射极节点 $e$ 的电位为 $v_e = v_n - v_{be2} = (-i_{b2})(r_{\pi 2} + R_1 \parallel r_d)$，因此流入 $r_{o1}$ 的分流为 $(-i_{b2})(r_{\pi 2} + R_1 \parallel r_d)/r_{o1}$。由于 $r_{\pi 2}/r_{o1} = \beta_0 V_T/V_A = 200(26\ \mathrm{mV})/130\ \mathrm{V} = 0.04 \ll 1$（且 $R_1 \parallel r_d \le r_d \ll r_{\pi 2}$），忽略 $r_{o1}$ 对 $R_o$ 的影响仅约 $2\%$；第 3 步末尾将给出保留 $r_{o1}$ 时的修正项。

### 第 2 步 — 基极节点的电流分配

设 $i_{b2}$ 为流入 $Q_2$ 基极的小信号电流。在节点 $n$ 列 KCL：

$$
\frac{v_n}{R_1} + \frac{v_n}{r_d} + i_{b2} = 0
\;\Rightarrow\;
i_d = \frac{v_n}{r_d} = -f\,i_{b2}, \qquad f = \frac{R_1}{R_1 + r_d}.
$$

忽略 $r_{o1}$ 的微小分流，$Q_1$ 从 $Q_2$ 发射极吸取 $i_{c1} \approx i_d = -f\,i_{b2}$，而 $Q_2$ 发射极流出的电流为 $i_{e2} = i_t + i_{b2}$：

$$
i_t + i_{b2} = -f\,i_{b2}
\;\Rightarrow\;
i_{b2} = -\frac{i_t}{1 + f}, \qquad i_{e2} = \frac{f}{1 + f}\,i_t.
$$

### 第 3 步 — 输出电阻

$Q_2$ 的基射极电压为 $v_{be2} = r_{\pi 2} i_{b2} = -r_{\pi 2} i_t/(1 + f)$。由于 $v_e \approx r_{\pi 2} i_t/(1 + f)$ 远小于 $v_x \approx \beta_0 r_{o2} i_t/(1 + f)$（比值约 $2\times 10^{-4}$），在 $Q_2$ 集电极列 KCL 得

$$
i_t = g_{m2} v_{be2} + \frac{v_x - v_e}{r_{o2}} \approx -\frac{\beta_0}{1 + f}\,i_t + \frac{v_x}{r_{o2}}
\;\Rightarrow\;
R_o = \frac{v_x}{i_t} = r_{o2}\left(1 + \frac{\beta_0}{1 + f}\right) \approx \frac{\beta_0 r_{o2}}{1 + f}.
$$

若在节点 $e$ 的 KCL 中保留 $r_{o1}$，分母中的 $1 + f$ 变为 $1 + f + (r_{\pi 2} + R_1 \parallel r_d)/r_{o1}$。

- 当 $R_1$ 很大（$R_1 \gg r_d$）时，$f \to 1$：基极电流变化的一半被镜像回 $Q_2$ 发射极，仅有一半的 $\beta_0$ 用于放大 $r_{o2}$，故 $R_o \to \beta_0 r_{o2}/2$。
- 当 $R_1 \to 0$ 时，$f \to 0$：节点 $n$ 交流接地，$R_o \to r_{o2}(1 + \beta_0) \approx \beta_0 r_{o2}$（保留 $r_{o1}$ 时即退化为经典共射共基极限 $r_{o2}[1 + g_{m2}(r_{\pi 2} \parallel r_{o1})]$）。

### 第 4 步 — 数值计算

在 $V_{CC} = 5\ \mathrm{V}$、$I_{IN} = 0$、$R_1 = 10\ \mathrm{k\Omega}$ 条件下，流入二极管叠接 $Q_4$–$Q_3$ 的直流参考电流由跨接在两个正偏 $V_{BE}$ 上的 $R_1$ 决定（假设 $V_{OUT} \gtrsim 1\ \mathrm{V}$ 时各管均处于正向有源区）。取 $V_T = 26\ \mathrm{mV}$、$I_S = 5\times10^{-15}\ \mathrm{A}$ 迭代得：

$$
V_{BE} = 26\ \mathrm{mV}\,\ln\frac{0.37\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.651\ \mathrm{V}, \qquad
I_{IN} = \frac{5\ \mathrm{V} - 2(0.651\ \mathrm{V})}{10\ \mathrm{k\Omega}} = 0.370\ \mathrm{mA}.
$$

计入双极型共射共基电流镜中的有限 $\beta_F$ 基极电流（忽略厄利效应）：

$$
I_{OUT} = I_{IN}\left(1 - \frac{4\beta_F + 2}{\beta_F^2 + 4\beta_F + 2}\right) = 0.370\ \mathrm{mA}\,(1 - 0.0197) = 0.363\ \mathrm{mA}.
$$

于是 $r_{o2} = V_A/I_{OUT} = 130\ \mathrm{V}/0.363\ \mathrm{mA} = 358\ \mathrm{k\Omega}$，$r_d \approx 2(26\ \mathrm{mV}/0.37\ \mathrm{mA}) = 140\ \Omega$，$f = 10\ \mathrm{k\Omega}/10.14\ \mathrm{k\Omega} = 0.986$，故

$$
R_o = 358\ \mathrm{k\Omega}\left(1 + \frac{200}{1.986}\right) = 36.4\ \mathrm{M\Omega} \approx \frac{\beta_0 r_{o2}}{2}
$$

（若计入 $r_{\pi 2}/r_{o1} = 0.04$ 项，则略降至 $35.8\ \mathrm{M\Omega}$）。

### 第 5 步 — 最低输出电压

由于 $Q_2$ 基极电位为 $V_n = 2V_{BE} \approx 1.30\ \mathrm{V}$，其发射极（即 $Q_1$ 集电极）比地高一个 $V_{BE}$（$V_{E2} \approx 0.65\ \mathrm{V}$）。

- **深饱和 / 直流 $I_{OUT}$ 拐点：** 按常规判据 $V_{CE2} \ge V_{CE(\mathrm{sat})} \approx 0.2\ \mathrm{V}$，

  $$
  V_{OUT(\min)} \approx V_{BE} + V_{CE(\mathrm{sat})} \approx 0.65 + 0.20 = 0.85\ \mathrm{V}.
  $$

  低于约 $0.85\ \mathrm{V}$ 时，$Q_2$ 进入深饱和，$I_{OUT}$ 急剧下降。
- **$R_o$ 更早开始下降的机制：** 由于有源区 $R_o \approx 36.8\ \mathrm{M\Omega}$ 对应的输出电导仅约 $27\ \mathrm{nS}$，在 $Q_2$ 远未深饱和之前，其基集结只要产生纳安级轻微正偏导通就会显著分流 $R_o$。当 $V_{BC2} = V_n - V_{OUT} > 0$ 时，反向基集结引入的增量电导为 $g_{bc} \approx (1 + 1/\beta_R)(I_S/V_T)e^{V_{BC2}/V_T}$（在 SPICE 默认 $\beta_R = 1$ 下，与 $f - \beta_R$ 成正比的基极反馈项几乎抵消）。令 $g_{bc} = 1/R_o \approx 27\ \mathrm{nS}$，解得 $V_{BC2} \approx 0.29\ \mathrm{V}$，即在 $V_{OUT} \approx 1.30 - 0.29 \approx 1.01\ \mathrm{V}$ 时 $R_o$ 就已减半；因此 $R_o$ 在 $V_{OUT} \approx 1.05\text{–}1.1\ \mathrm{V}$ 以下便开始显著下降。

### 第 6 步 — $\beta_F$ 灵敏度

$\beta_F$ 降低 $50\%$（由 $200$ 变为 $100$）时，镜像增益误差项由 $802/40802 = 1.97\%$ 变为 $402/10402 = 3.87\%$，故

$$
I_{OUT} = 0.370\ \mathrm{mA}\,(1 - 0.0387) = 0.356\ \mathrm{mA},
$$

比 $\beta_F = 200$ 时降低 $1.9\%$。由于 $R_o \approx \beta_0 r_{o2}/(1 + f)$ 近似正比于 $\beta_0$（此时 $r_{o2} = 130\ \mathrm{V}/0.356\ \mathrm{mA} = 365\ \mathrm{k\Omega}$），$R_o$ 几乎减半至 $18.8\ \mathrm{M\Omega}$。

### 第 7 步 — SPICE 验证

```spice
* grsim-04-04 bipolar cascode current mirror
VCC  vcc 0 5
R1   vcc n 10k
Q4   n n m npn
Q3   m m 0 npn
Q2   out n e npn
Q1   e m 0 npn
VOUT out 0 3
.model npn npn is=5e-15 bf=200 vaf=130
.control
dc VOUT 0 5 1m
let iout = -i(VOUT)
wrdata iv.txt iout
op
tf v(n) VOUT
print all
.endc
.end
```

`VOUT` 在 $3\ \mathrm{V}$ 处由 `.tf` 得到的输入电阻即为 $R_o$（ngspice 默认 $27\ ^\circ\mathrm{C}$，$V_T \approx 25.86\ \mathrm{mV}$；若设温度 $28.57\ ^\circ\mathrm{C}$ 使 $V_T = 26\ \mathrm{mV}$，$I_{OUT}$ 与 $R_o$ 变化均小于 $0.2\%$）。将模型改为 `bf=100` 重复仿真，并在拐点附近对多个 $V_{OUT}$ 运行 `.tf` 以跟踪 $R_o(V_{OUT})$。

| 量 | 手算 | ngspice（$27\ ^\circ\mathrm{C}$） |
|---|---|---|
| $3\ \mathrm{V}$ 处 $I_{OUT}$，$\beta_F = 200$ | $0.363\ \mathrm{mA}$ | $0.3634\ \mathrm{mA}$ |
| $3\ \mathrm{V}$ 处 $I_{OUT}$，$\beta_F = 100$ | $0.356\ \mathrm{mA}$（$-1.9\%$） | $0.3564\ \mathrm{mA}$（$-1.91\%$） |
| $3\ \mathrm{V}$ 处 $R_o$，$\beta_F = 200$ | $36.4\ \mathrm{M\Omega}$ | $36.8\ \mathrm{M\Omega}$ |
| $3\ \mathrm{V}$ 处 $R_o$，$\beta_F = 100$ | $18.8\ \mathrm{M\Omega}$ | $19.2\ \mathrm{M\Omega}$ |
| 直流 $I_{OUT}$ 拐点（$I_{OUT}$ 与 $3\ \mathrm{V}$ 值相差 $0.1\%$ 以内） | $\approx 0.85\ \mathrm{V}$ | $0.85\ \mathrm{V}$ |
| $R_o$ 跌落点（$R_o$ 降至有源区值一半，$\beta_F = 200$） | $\approx 1.01\ \mathrm{V}$ | $1.01\ \mathrm{V}$（$1.05\ \mathrm{V}$ 处 $30.5\ \mathrm{M\Omega}$，$1.00\ \mathrm{V}$ 处 $16.3\ \mathrm{M\Omega}$，$0.90\ \mathrm{V}$ 处 $0.62\ \mathrm{M\Omega}$） |

![双极型共射共基电流镜在 BF = 200 与 BF = 100 时的 ngspice IOUT–VOUT 曲线，标出 0.85 V 直流拐点、1.05 V 处 Ro 跌落起点与平坦有源区](/q/grsim-04-04/solution-iv.zh.svg)

在 $V_{OUT} \approx 1.1\ \mathrm{V}$ 以上曲线基本平坦，电流为 $0.363\ \mathrm{mA}$，斜率为 $1/(36.8\ \mathrm{M\Omega}) \approx 0.027\ \mu\mathrm{A/V}$（仿真 $R_o$ 略高于按 $V_A/I_{OUT}$ 的手算值，因 Gummel-Poon 模型中厄利因子 $1 + V_{CE2}/V_A \approx 1.018$ 同时提高了 $r_{o2}$ 与 $\beta_{02}$）。低于约 $1.05\ \mathrm{V}$ 时，$Q_2$ 基集结的轻微正偏使 $R_o$ 迅速跌落（$1.00\ \mathrm{V}$ 处为 $16.3\ \mathrm{M\Omega}$，$0.90\ \mathrm{V}$ 处为 $0.62\ \mathrm{M\Omega}$，$0.85\ \mathrm{V}$ 处仅 $91\ \mathrm{k\Omega}$）。低于 $0.85\ \mathrm{V}$ 的直流拐点后，$Q_2$ 进入深饱和，$I_{OUT}$ 急剧下降并在 $0.63\ \mathrm{V}$ 处过零。当 $V_{OUT}$ 趋近 $0\ \mathrm{V}$ 时，$Q_2$ 正偏的基集结将节点 $n$ 钳位到 $V_n \approx 0.65\ \mathrm{V}$，使 $Q_4$、$Q_3$ 上各自仅分得约 $0.32\ \mathrm{V}$，因此 $Q_1, Q_3, Q_4$ 基本截止，$R_1$ 中的电流（$(5 - 0.65)\ \mathrm{V}/10\ \mathrm{k\Omega} = 0.435\ \mathrm{mA}$）几乎全部经 $Q_2$ 基集结从输出端流出（$V_{OUT} = 0$ 时 $I_{OUT} = -0.435\ \mathrm{mA}$）。$\beta_F = 100$ 时平台电流降低 $1.9\%$，有源区斜率几乎加倍（$R_o = 19.2\ \mathrm{M\Omega}$），与手算结果吻合。
