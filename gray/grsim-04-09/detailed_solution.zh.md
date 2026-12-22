# 详细步骤 - grsim-04-09

在 Wilson 电流镜中，二极管连接的 $Q_3$ 与 $Q_1$ 构成电流镜，检测 $Q_2$ 的发射极电流并从输入节点（节点 $n$）吸取相等的电流。这一并联–串联负反馈抑制了 $Q_2$ 发射极电流的变化，从而将输出电阻提高到 $\beta_0 r_{o2}/2$ 量级，并抵消了一阶 $1/\beta_F$ 直流电流误差。下文依次完成直流工作区与偏置计算、小信号节点推导 $R_o$、$5\ \mathrm{V}$ 变化百分比与 $\beta_F$ 灵敏度手算，最后用完整器件模型在 ngspice 中逐项验证。

### 第 1 步 — 直流工作区与偏置

当 $V_{OUT} \gtrsim V_{BE} + V_{CE(\mathrm{sat})} \approx 0.9\ \mathrm{V}$ 时，$Q_2$ 的基集结反偏，且 $Q_1$ 满足 $V_{CE1} = 2V_{BE}$、$Q_3$ 满足 $V_{CE3} = V_{BE}$，三只相同 npn 管均工作在正向有源区。输入节点 $n$（$Q_2$ 基极）比地高两个 $V_{BE}$。手算时忽略厄利效应与 $r_b$，先取 $I_C \approx 1\ \mathrm{mA}$ 估算：

$$
V_{BE} = V_T\ln\frac{I_C}{I_S} = (26\ \mathrm{mV})\ln\frac{1\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.677\ \mathrm{V},
\qquad
I_{IN} = \frac{15\ \mathrm{V} - 2(0.677\ \mathrm{V})}{13.7\ \mathrm{k\Omega}} = 0.996\ \mathrm{mA}.
$$

为求 $I_{OUT}$ 与 $I_{IN}$ 的关系，对节点 $b$（$Q_2$ 发射极）和节点 $n$ 列 KCL。因 $Q_1$ 与 $Q_3$ 具有相同的 $V_{BE}$，故 $I_{C1} = I_{C3} = I_C$，$I_{B1} = I_{B3} = I_C/\beta_F$：

$$
I_{E2} = I_{C3} + I_{B1} + I_{B3} = I_C\left(1 + \frac{2}{\beta_F}\right),
\qquad
I_{OUT} = I_{C2} = \frac{\beta_F}{\beta_F+1}I_{E2} = I_C\frac{\beta_F+2}{\beta_F+1},
$$

$$
I_{IN} = I_{C1} + I_{B2} = I_C + \frac{I_{E2}}{\beta_F+1} = I_C\frac{\beta_F^2 + 2\beta_F + 2}{\beta_F(\beta_F+1)}.
$$

两式相除即得 Wilson 电流镜的电流传输比：

$$
I_{OUT} = I_{IN}\frac{\beta_F^2 + 2\beta_F}{\beta_F^2 + 2\beta_F + 2}
= I_{IN}\left[1 - \frac{2}{\beta_F^2 + 2\beta_F + 2}\right] = 0.996\ \mathrm{mA}.
$$

在 $\beta_F = 200$ 时，电流比误差仅 $-2/40402 = -0.005\%$（对 $V_{BE1}, V_{BE2}$ 精确迭代可得 $I_{IN} = 0.9961\ \mathrm{mA}$、$I_{OUT} = 0.9961\ \mathrm{mA}$）。

### 第 2 步 — 小信号参数

取 $I_C = 0.996\ \mathrm{mA}$、$\beta_0 = 200$、$V_A = 130\ \mathrm{V}$、$V_T = 26\ \mathrm{mV}$ 及 $r_b = 0$、$r_\mu \to \infty$：

$$
r_{o1} = r_{o2} = \frac{V_A}{I_C} = \frac{130\ \mathrm{V}}{0.996\ \mathrm{mA}} = 130.5\ \mathrm{k\Omega},
\qquad
r_{\pi2} = \frac{\beta_0 V_T}{I_C} = 5.22\ \mathrm{k\Omega},
\qquad
g_m = \frac{I_C}{V_T} = 38.3\ \mathrm{mS},
$$

$$
R_n = R \parallel r_{o1} = 13.7\ \mathrm{k\Omega} \parallel 130.5\ \mathrm{k\Omega} = 12.40\ \mathrm{k\Omega}.
$$

其中 $R_n$ 是输入节点 $n$ 除 $Q_2$ 之外到交流地的总电阻。节点 $b$（$Q_2$ 发射极）经二极管连接的 $Q_3$ 接到交流地，等效阻抗约为 $1/g_{m3} = 26.1\ \Omega$，因此其小信号电压 $v_b$ 远小于 $v_n$ 和 $v_x$。

### 第 3 步 — 输出电阻

在 $Q_2$ 的集电极（输出节点）施加小信号测试电压 $v_x$ 并注入测试电流 $i_t$，设流入 $Q_2$ 基极的小信号电流为 $i_{b2}$。$Q_2$ 的发射极电流 $i_{e2} = i_t + i_{b2}$ 流入节点 $b$（二极管 $Q_3$ 及 $Q_1, Q_3$ 基极）。忽略节点 $b$ 处 $2/\beta_0$ 的镜像损失和 $r_{o3}$ 的影响，$Q_1$ 将该电流镜像并从节点 $n$ 吸取 $i_{c1} \approx i_t + i_{b2}$。由于 $|v_b| \approx |i_{e2}|/g_{m3} \ll |r_{\pi2}i_{b2}|$，有 $v_n = v_b + r_{\pi2}i_{b2} \approx r_{\pi2}i_{b2}$。在节点 $n$ 列 KCL：

$$
\frac{v_n}{R_n} + i_{c1} + i_{b2} = 0
\;\Rightarrow\;
i_{b2}\left(\frac{r_{\pi2}}{R_n} + 2\right) = -i_t
\;\Rightarrow\;
i_{b2} = -\frac{i_t}{2 + r_{\pi2}/R_n}.
$$

再在 $Q_2$ 集电极列 KCL，$i_t$ 等于受控集电极电流 $g_{m2}v_{be2} = \beta_0 i_{b2}$ 加上流过 $r_{o2}$ 的电流 $(v_x - v_b)/r_{o2} \approx v_x/r_{o2}$：

$$
i_t = \beta_0 i_{b2} + \frac{v_x}{r_{o2}}
\;\Rightarrow\;
v_x = r_{o2}(i_t - \beta_0 i_{b2}).
$$

将 $i_{b2}$ 代入即得输出电阻：

$$
R_o = \frac{v_x}{i_t} = r_{o2}\left[1 + \frac{\beta_0}{2 + r_{\pi2}/R_n}\right]
= 130.5\ \mathrm{k\Omega}\left[1 + \frac{200}{2 + 5.22/12.40}\right]
= 130.5\ \mathrm{k\Omega}\left[1 + \frac{200}{2.421}\right]
= 10.9\ \mathrm{M\Omega}.
$$

（若不作近似、联立全部三节点小信号 KCL 方程求解，得 $R_o = 10.86\ \mathrm{M\Omega}$，误差仅 $0.5\%$。）若用理想电流源驱动节点 $n$（$R_n \to \infty$），则退化为熟知的 $\beta_0 r_{o2}/2 \approx 13.1\ \mathrm{M\Omega}$。有限的 $13.7\ \mathrm{k\Omega}$ 偏置电阻分流了部分基极电流变化，使反馈提升作用略有减小。

### 第 4 步 — $V_{OUT}$ 变化 $5\ \mathrm{V}$ 时 $I_{OUT}$ 的变化

$$
\frac{\Delta I_{OUT}}{I_{OUT}} = \frac{\Delta V_{OUT}}{R_o I_{OUT}}
= \frac{5\ \mathrm{V}}{(10.9\ \mathrm{M\Omega})(0.996\ \mathrm{mA})} = 0.046\%
$$

（若按理想输入电流源取 $13.1\ \mathrm{M\Omega}$，则为 $0.038\%$）。

### 第 5 步 — $\beta_F$ 灵敏度（手算）

当 $\beta_F$ 减小 $50\%$ 变为 $\beta_F = 100$ 时，Wilson 电流镜的误差项变为 $-2/(100^2 + 200 + 2) = -2/10202 = -0.020\%$，因此直流输出电流只下降约 $0.020\% - 0.005\% = 0.015\%$。Wilson 负反馈抵消了一阶 $1/\beta_F$ 基极电流误差，只留下 $2/\beta_F^2$ 量级的残余误差。

不过 $R_o$ 对 $\beta_0$ 敏感得多：$\beta_0 = 100$ 时 $r_{\pi2}$ 减半至 $2.61\ \mathrm{k\Omega}$（$r_{\pi2}/R_n = 0.211$），故

$$
R_o \approx 130.5\ \mathrm{k\Omega}\left[1 + \frac{100}{2 + 0.211}\right] = 6.0\ \mathrm{M\Omega}
$$

（降幅略小于 $2$ 倍，因为 $r_{\pi2}$ 减半也减小了分流因子 $r_{\pi2}/R_n$）。

### 第 6 步 — SPICE 验证

```spice
* grsim-04-09 Wilson current mirror (full model)
VCC  vcc 0 15
R    vcc n 13.7k
Q1   n b 0 npn
Q3   b b 0 npn
Q2   out n b npn
VOUT out 0 5
.model npn npn is=5e-15 bf=200 vaf=130 rb=200 tf=0.35n cje=1p cjc=0.3p cjs=3p
.control
op
tf v(b) VOUT
print all
dc VOUT 0 15 2m
let iout = -i(VOUT)
wrdata iv.txt iout
.endc
.end
```

仿真在 ngspice 默认温度（$27\ ^\circ\mathrm{C}$，$V_T = 25.86\ \mathrm{mV}$；若设为 $28.57\ ^\circ\mathrm{C}$ 使 $V_T = 26.00\ \mathrm{mV}$，$R_o$ 变化小于 $0.1\%$）下运行，并以 `bf=100` 重复一次。`VOUT = 5 V` 处 `.tf` 给出的输入电阻即为小信号输出电阻 $R_o$。

| 量 | 手算 | ngspice（$\beta_F = 200$） | ngspice（$\beta_F = 100$） |
|---|---|---|---|
| $5\ \mathrm{V}$ 处 $I_{OUT}$ | $0.996\ \mathrm{mA}$ | $0.9917\ \mathrm{mA}$ | $0.9917\ \mathrm{mA}$ |
| $5\ \mathrm{V}$ 处 $R_o$ | $10.9\ \mathrm{M\Omega}$ | $11.4\ \mathrm{M\Omega}$ | $6.3\ \mathrm{M\Omega}$ |
| $\Delta I_{OUT}/I_{OUT}$（$5 \to 10\ \mathrm{V}$） | $0.046\%$ | $0.043\%$ | $0.077\%$ |
| $I_{OUT}$ 变化（$\beta_F: 200 \to 100$） | $-0.015\%$ | —（基准） | $2\ \mathrm{V}$ 处 $-0.021\%$；$5\ \mathrm{V}$ 处 $+0.001\%$；$10\ \mathrm{V}$ 处 $+0.035\%$ |

![Wilson 电流镜在 βF = 200 与 βF = 100 时 0 至 15 V 的 ngspice 大信号 IOUT–VOUT 特性及有源区局部放大图](/q/grsim-04-09/solution-iv.zh.svg)

SPICE 对比的主要结论如下：

- **输出电阻与 $5\ \mathrm{V}$ 变化百分比：** $R_o$（$11.4\ \mathrm{M\Omega}$）和 $\Delta I_{OUT}/I_{OUT}$（$0.043\%$）与手算结果的偏差均在 $5\%$ 以内。SPICE 给出的 $R_o$ 略高于手算，是因为在 $V_{OUT} = 5\ \mathrm{V}$（$V_{CB2} = 3.65\ \mathrm{V}$）处，Gummel–Poon 模型的厄利因子同时增大了 $r_{o2} = (V_A + V_{CB2})/I_{C2} \approx 134.8\ \mathrm{k\Omega}$ 和有效小信号电流增益 $\beta_{0,2} = \beta_F(1 + V_{CB2}/V_A) \approx 205.6$。
- **直流输出电流：** $I_{OUT} = 0.9917\ \mathrm{mA}$ 比手算值（$0.996\ \mathrm{mA}$）低约 $0.4\%$。由于 $Q_1$ 工作在 $V_{CE1} = 2V_{BE}$ 而 $Q_3$ 工作在 $V_{CE3} = V_{BE}$，厄利效应造成 $I_{C1}/I_{C3} \approx 1 + V_{BE}/V_A \approx 1.0052$，使 $I_{OUT}$ 相对 $I_{IN} = 0.9966\ \mathrm{mA}$ 略有下降；同时 $r_b = 200\ \Omega$ 也使节点电压 $V_n$ 略有抬高。
- **$\beta_F$ 灵敏度：** 手算与仿真均表明，$I_{OUT}$ 对 $\beta_F$ 变化 $-50\%$ 极不敏感。刚过拐点处（$V_{OUT} = 1\ \mathrm{V}$）SPICE 变化为 $-0.029\%$（包含 $-0.015\%$ 的 Wilson 增益误差以及基极电流加倍流过 $r_b = 200\ \Omega$ 引起的 $-0.013\%$ 输入电流下降）。随着 $V_{OUT}$ 升高，$\beta_F = 100$ 下更小的 $R_o$（$6.3\ \mathrm{M\Omega}$ 对比 $11.4\ \mathrm{M\Omega}$）导致有源区斜率更大（$5\ \mathrm{V}$ 处 $0.159\ \mu\mathrm{A/V}$ 对比 $0.088\ \mu\mathrm{A/V}$），两条曲线在约 $4.9\ \mathrm{V}$ 处相交（见插图），因此净变化在 $2\ \mathrm{V}$ 处为 $-0.021\%$、$5\ \mathrm{V}$ 处为 $+0.001\%$、$10\ \mathrm{V}$ 处为 $+0.035\%$。
- **大信号 $I_{OUT}$–$V_{OUT}$ 特性（$0$ 至 $15\ \mathrm{V}$）：** 在约 $0.85\ \mathrm{V}$（$\approx V_{BE} + V_{CE(\mathrm{sat})}$）的拐点以上直至 $15\ \mathrm{V}$，$I_{OUT}$ 平坦地保持在约 $0.992\ \mathrm{mA}$；$\beta_F = 200$ 时 $5\ \mathrm{V}$ 处局部斜率为 $0.088\ \mu\mathrm{A/V}$，$5\text{–}10\ \mathrm{V}$（及 $1\text{–}15\ \mathrm{V}$）平均斜率为 $0.085\ \mu\mathrm{A/V}$（$\beta_F = 100$ 时 $5\ \mathrm{V}$ 处局部斜率为 $0.159\ \mu\mathrm{A/V}$，平均斜率为 $0.153\ \mu\mathrm{A/V}$）。拐点以下 $Q_2$ 饱和，电流急剧下降并于 $0.67\ \mathrm{V}$ 处过零；低于 $0.67\ \mathrm{V}$ 后 $Q_2$ 基集结正偏，偏置电阻 $R$ 的全部电流经输出端反向流出，在 $V_{OUT} = 0$ 时 $V_n \approx 0.674\ \mathrm{V} + I_{B2}r_b \approx 0.88\ \mathrm{V}$，故 $I_{OUT} = -(15 - 0.88)/13.7\ \mathrm{k\Omega} = -1.03\ \mathrm{mA}$。
