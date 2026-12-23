# 参考答案 - grsim-04-04

- **$R_o$ 的解析表达式：** 在小信号等效电路中，理想直流电流源 $I_{IN}$ 开路，仅剩 $R_1$ 接在上部基极节点 $n$（$Q_2$、$Q_4$ 基极）与交流地之间。令 $f = R_1/(R_1 + r_d)$ 表示 $Q_2$ 基极电流变化中向下流过二极管串 $Q_4$–$Q_3$（小信号电阻 $r_d \approx 1/g_{m4} + 1/g_{m3} \approx 2/g_m$）而非流经 $R_1$ 的比例。该电流经 $Q_3$–$Q_1$ 镜像到 $Q_2$ 的发射极。由于 $r_{\pi 2}/r_{o1} = \beta_0 V_T/V_A = 0.04 \ll 1$，忽略 $r_{o1}$ 的微小分流可得 $i_{e2} = f\,i_t/(1 + f)$、$i_{b2} = -i_t/(1 + f)$，从而
  $$R_o \approx r_{o2}\left(1 + \frac{\beta_0}{1 + f}\right) \approx \frac{\beta_0 r_{o2}}{1 + f}, \qquad f = \frac{R_1}{R_1 + r_d}$$
  （若保留 $r_{o1}$，分母中的 $1 + f$ 变为 $1 + f + (r_{\pi 2} + R_1 \parallel r_d)/r_{o1}$，修正量约 $2\%$）。
  当 $R_1 \to \infty$ 时，$f \to 1$，$R_o \to \beta_0 r_{o2}/2$；当 $R_1 \to 0$ 时，$f \to 0$，$R_o \to \beta_0 r_{o2}$（更精确地为 $r_{o2}[1 + g_{m2}(r_{\pi 2}\parallel r_{o1})]$）。

- **偏置与 $R_o$ 数值（$V_{CC} = 5\ \mathrm{V}$，$I_{IN} = 0$，$R_1 = 10\ \mathrm{k\Omega}$，$V_T = 26\ \mathrm{mV}$）：**
  $$V_{BE} \approx V_T\ln\frac{0.37\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.651\ \mathrm{V}, \qquad I_{IN} = \frac{5 - 2V_{BE}}{10\ \mathrm{k\Omega}} = 0.370\ \mathrm{mA}.$$
  计入有限 $\beta_F = 200$，
  $$I_{OUT} = I_{IN}\left(1 - \frac{4\beta_F + 2}{\beta_F^2 + 4\beta_F + 2}\right) = 0.370\ \mathrm{mA}\,(1 - 0.0197) = 0.363\ \mathrm{mA}.$$
  于是 $r_{o2} = V_A/I_{OUT} = 358\ \mathrm{k\Omega}$，$r_d \approx 2(26\ \mathrm{mV}/0.37\ \mathrm{mA}) = 140\ \Omega$，$f = 10/10.14 = 0.986$，故
  $$R_o = 358\ \mathrm{k\Omega}\left(1 + \frac{200}{1.986}\right) = 36.4\ \mathrm{M\Omega} \approx \frac{\beta_0 r_{o2}}{2}$$
  （保留 $r_{o1}$ 时为 $35.8\ \mathrm{M\Omega}$）。

- **$R_o$ 开始显著下降的最低 $V_{OUT}$：**
  - *深饱和 / 直流 $I_{OUT}$ 拐点估算：* $Q_2$ 基极位于 $2V_{BE} \approx 1.30\ \mathrm{V}$，故其发射极电位 $V_{E2} = V_{CE1} \approx V_{BE} \approx 0.65\ \mathrm{V}$；当 $V_{OUT}$ 低于 $V_{OUT(\min)} = V_{CE1} + V_{CE2(\mathrm{sat})} \approx 0.65 + 0.20 = 0.85\text{–}0.9\ \mathrm{V}$ 时，$Q_2$ 进入深饱和。
  - *$R_o$ 实际跌落起点（SPICE 验证）：* 由于 $R_o \approx 37\ \mathrm{M\Omega}$ 对应的输出电导仅约 $27\ \mathrm{nS}$，$Q_2$ 的基集结在远未深饱和时只需轻微正偏（$V_{BC2} \approx 0.25\text{–}0.30\ \mathrm{V}$）即可产生纳安级反向电流并分流 $R_o$。在 ngspice（默认 $\beta_R = 1$，$27\ ^\circ\mathrm{C}$）中，$R_o$ 在 $V_{OUT} \approx 1.05\text{–}1.1\ \mathrm{V}$ 以下便开始显著下降（$1.10\ \mathrm{V}$ 处为 $34.9\ \mathrm{M\Omega}$，$1.05\ \mathrm{V}$ 处为 $30.5\ \mathrm{M\Omega}$），在 $1.01\ \mathrm{V}$ 处已降至一半（$1.00\ \mathrm{V}$ 处为 $16.3\ \mathrm{M\Omega}$），到 $0.90\ \mathrm{V}$ 时已跌至 $0.62\ \mathrm{M\Omega}$、$0.85\ \mathrm{V}$ 时仅为 $91\ \mathrm{k\Omega}$（尽管直流 $I_{OUT}$ 直到 $0.85\ \mathrm{V}$ 仍保持在 $3\ \mathrm{V}$ 平台值的 $0.1\%$ 以内）。

- **$\beta_F$ 灵敏度（$\beta_F: 200 \to 100$，即改变 $-50\%$）：** 有限 $\beta_F$ 增益误差由 $-1.97\%$ 变为 $-3.87\%$，手算 $I_{OUT}$ 由 $0.363\ \mathrm{mA}$ 降至 $0.356\ \mathrm{mA}$（约 $-1.9\%$），$R_o$ 也由 $36.4\ \mathrm{M\Omega}$ 减半至 $18.8\ \mathrm{M\Omega}$。

- **SPICE 验证与大信号 $I_{OUT}$–$V_{OUT}$ 特性（ngspice，$27\ ^\circ\mathrm{C}$）：**
  在 $V_{OUT} = 3\ \mathrm{V}$ 处，$\beta_F = 200$ 时 $I_{OUT} = 0.3634\ \mathrm{mA}$、$R_o = 36.8\ \mathrm{M\Omega}$；$\beta_F = 100$ 时 $I_{OUT} = 0.3564\ \mathrm{mA}$（$-1.91\%$）、$R_o = 19.2\ \mathrm{M\Omega}$。
  在 $0$ 至 $5\ \mathrm{V}$ 大信号扫描中，$V_{OUT} = 0$ 时 $Q_2$ 基集结正偏（$V_n \approx 0.65\ \mathrm{V}$），使 $Q_1, Q_3, Q_4$ 基本截止，$R_1$ 中几乎全部电流 $(5 - 0.65)\ \mathrm{V}/10\ \mathrm{k\Omega} \approx 0.435\ \mathrm{mA}$ 经 $Q_2$ 基集结流出输出端（$I_{OUT} = -0.435\ \mathrm{mA}$）。随 $V_{OUT}$ 升高，$Q_1, Q_3, Q_4$ 导通而 $Q_2$ 仍处于饱和，曲线陡升并在 $0.63\ \mathrm{V}$ 处过零，在 $0.85\ \mathrm{V}$ 处到达直流拐点，拐点之上在 $0.363\ \mathrm{mA}$ 附近基本平坦（在约 $1.1\ \mathrm{V}$ 以上的有源区斜率为 $1/36.8\ \mathrm{M\Omega} \approx 0.027\ \mu\mathrm{A/V}$）。

![双极型共射共基电流镜在 BF = 200 与 BF = 100 时的 ngspice IOUT–VOUT 特性曲线](/q/grsim-04-04/solution-iv.zh.svg)

## 评分说明

- **$R_o$ 解析表达式：** 满分需推导出 $R_o \approx r_{o2}[1 + \beta_0/(1 + f)]$（或保留有限 $r_{o1}$ 的等价形式），其中 $f = R_1/(R_1 + r_d)$、$r_d \approx 2/g_m$，并证明 $R_1 \gg r_d$ 时 $R_o \to \beta_0 r_o/2$，以及 $R_1 \to 0$ 时 $R_o \to \beta_0 r_o$（或 $r_{o2}[1 + g_{m2}(r_{\pi 2}\parallel r_{o1})]$）。
- **$R_o$ 数值与最低 $V_{OUT}$：** 题给偏置下需给出 $I_{OUT} \approx 0.36\text{–}0.37\ \mathrm{mA}$ 与 $R_o \approx 33\text{–}40\ \mathrm{M\Omega}$。最低输出电压既接受经典的深饱和估算 $V_{OUT(\min)} \approx V_{BE} + V_{CE(\mathrm{sat})} \approx 0.85\text{–}0.9\ \mathrm{V}$（直流 $I_{OUT}$ 拐点），也接受按 $Q_2$ 基集结轻度正偏导致 $R_o$ 跌落给出的约 $1.0\text{–}1.1\ \mathrm{V}$ 估算。
- **SPICE 验证、$\beta_F$ 灵敏度与 $I_{OUT}$–$V_{OUT}$ 曲线：** 正确仿真应给出 $\beta_F = 200$ 时 $I_{OUT} \approx 0.363\ \mathrm{mA}$，$\beta_F$ 减小 $50\%$ 使 $I_{OUT}$ 降低约 $2\%$（约 $-1.9\%$，降至 $0.356\ \mathrm{mA}$）且 $R_o$ 减半；曲线在约 $0.85\text{–}0.9\ \mathrm{V}$ 以上直流平台平坦，在 $V_{OUT} \gtrsim 1.05\text{–}1.1\ \mathrm{V}$ 后小信号 $R_o$ 达到数十 $\mathrm{M\Omega}$（与手算相差在 $\pm 15\%$ 以内），在约 $0.63\ \mathrm{V}$ 处过零，并在 $V_{OUT} = 0$ 处出现约 $-0.435\ \mathrm{mA}$ 的反向电流。
- **原则性错误：** 认为大 $R_1$ 时 $R_o = \beta_0 r_o$ 或 $R_o \approx r_o$ 均属错误。
