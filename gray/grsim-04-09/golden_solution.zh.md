# 参考答案 - grsim-04-09

- **直流偏置（手算，$r_b = 0$，$r_\mu \to \infty$，忽略厄利效应）：** 当 $V_{OUT} \gtrsim 0.9\ \mathrm{V}$ 时，$Q_1$–$Q_3$ 均工作于正向有源区。取 $I_C \approx 1\ \mathrm{mA}$，得 $V_{BE} = V_T\ln(I_C/I_S) \approx 0.677\ \mathrm{V}$，从而
  $$I_{IN} = \frac{15\ \mathrm{V} - 2V_{BE}}{13.7\ \mathrm{k\Omega}} \approx 0.996\ \mathrm{mA}, \qquad I_{OUT} = I_{IN}\left[1 - \frac{2}{\beta_F^2 + 2\beta_F + 2}\right] \approx 0.996\ \mathrm{mA}.$$
- **输出电阻（手算）：** 由 $r_{o1} = r_{o2} = V_A/I_C \approx 130.5\ \mathrm{k\Omega}$、$r_{\pi2} = \beta_0 V_T/I_C \approx 5.22\ \mathrm{k\Omega}$ 及 $R_n = R \parallel r_{o1} = 13.7\ \mathrm{k\Omega} \parallel 130.5\ \mathrm{k\Omega} \approx 12.40\ \mathrm{k\Omega}$，得
  $$R_o \approx r_{o2}\left[1 + \frac{\beta_0}{2 + r_{\pi2}/R_n}\right] \approx 130.5\ \mathrm{k\Omega}\left(1 + \frac{200}{2 + 0.421}\right) \approx 10.9\ \mathrm{M\Omega}$$
  （精确小信号节点分析结果为 $10.86\ \mathrm{M\Omega}$）。若由理想电流源驱动输入节点（$R_n \to \infty$），则退化为经典的 Wilson 电流镜结果 $R_o \approx \beta_0 r_{o2}/2 \approx 13.1\ \mathrm{M\Omega}$。
- **$V_{OUT}$ 变化 $5\ \mathrm{V}$ 时 $I_{OUT}$ 的变化百分比（手算）：**
  $$\frac{\Delta I_{OUT}}{I_{OUT}} = \frac{\Delta V_{OUT}}{R_o I_{OUT}} = \frac{5\ \mathrm{V}}{(10.9\ \mathrm{M\Omega})(0.996\ \mathrm{mA})} \approx 0.046\%$$
  （若按理想电流源近似取 $13.1\ \mathrm{M\Omega}$，则约 $0.038\%$）。
- **SPICE 对比（完整器件模型，ngspice 默认 $27\ ^\circ\mathrm{C}$，$V_{OUT} = 5\ \mathrm{V}$）：** $I_{OUT} = 0.9917\ \mathrm{mA}$（比手算低约 $0.4\%$，主要来自 $Q_1$ 与 $Q_3$ 集射极电压不同引起的厄利效应失配及 $r_b$ 压降），$R_o = 11.4\ \mathrm{M\Omega}$（与手算相差在 $5\%$ 以内；$5\ \mathrm{V}$ 处局部斜率为 $0.088\ \mu\mathrm{A/V}$），$V_{OUT}$ 从 $5\ \mathrm{V}$ 变至 $10\ \mathrm{V}$ 时 $\Delta I_{OUT}/I_{OUT} = 0.043\%$（平均斜率 $0.085\ \mu\mathrm{A/V}$）。
- **$\beta_F$ 灵敏度（$\beta_F$ 改变 $-50\%$，即由 $200$ 降至 $100$）：** 手算下，电流镜增益误差 $-2/(\beta_F^2 + 2\beta_F + 2)$ 由 $-0.005\%$ 变为 $-0.020\%$，$I_{OUT}$ 仅下降约 $0.015\%$，而 $R_o$ 降至约 $6.0\ \mathrm{M\Omega}$。SPICE 中，$5\ \mathrm{V}$ 处 $R_o$ 由 $11.4\ \mathrm{M\Omega}$ 降至 $6.3\ \mathrm{M\Omega}$（$5 \to 10\ \mathrm{V}$ 的 $\Delta I_{OUT}/I_{OUT}$ 由 $0.043\%$ 增至 $0.077\%$），但整个有源区内 $I_{OUT}$ 的净变化依然极小：$1\ \mathrm{V}$ 处为 $-0.029\%$，$2\ \mathrm{V}$ 处为 $-0.021\%$，$5\ \mathrm{V}$ 处为 $+0.001\%$，$10\ \mathrm{V}$ 处为 $+0.035\%$（因 $R_o$ 减小使曲线斜率增大，在较高 $V_{OUT}$ 下抵消了微小的直流下降，两条曲线在约 $4.9\ \mathrm{V}$ 处相交）。
- **大信号 $I_{OUT}$–$V_{OUT}$ 特性（$0$ 至 $15\ \mathrm{V}$）：** 当 $V_{OUT} = 0$ 时，$Q_2$ 的基集结正偏，电阻 $R$ 中的电流经其反向流出输出端，得 $I_{OUT} \approx -1.03\ \mathrm{mA}$（计入 $I_{B2}r_b \approx 0.21\ \mathrm{V}$ 后 $V_n \approx 0.88\ \mathrm{V}$；手算约 $-1.0\ \mathrm{mA}$）。随 $V_{OUT}$ 增大，$Q_2$ 迅速退出饱和，曲线在 $0.67\ \mathrm{V}$ 处过零，在约 $V_{BE} + V_{CE(\mathrm{sat})} \approx 0.85\text{–}0.9\ \mathrm{V}$ 处到达拐点；拐点之上至 $15\ \mathrm{V}$ 稳定在约 $0.992\ \mathrm{mA}$，平均斜率为 $0.085\ \mu\mathrm{A/V}$（$\beta_F = 200$）或 $0.153\ \mu\mathrm{A/V}$（$\beta_F = 100$）。

![Wilson 电流镜在 βF = 200 与 βF = 100 时 0 至 15 V 的 ngspice 大信号 IOUT–VOUT 特性及有源区局部放大图](/q/grsim-04-09/solution-iv.zh.svg)

## 评分说明

- **输出电阻与 $5\ \mathrm{V}$ 变化百分比（手算）：** 满分需给出 $\beta_0 r_{o2}/2$ 量级的输出电阻——计入输入节点并联电阻 $R \parallel r_{o1} \approx 12.4\ \mathrm{k\Omega}$ 时为 $R_o \approx 10.9\ \mathrm{M\Omega}$（若明确声明采用理想电流源近似，也可接受 $\beta_0 r_{o2}/2 \approx 13\ \mathrm{M\Omega}$）——并据此求得 $5\ \mathrm{V}$ 对应的变化百分比 $\Delta I_{OUT}/I_{OUT} \approx 0.046\%$（取 $13\ \mathrm{M\Omega}$ 时约 $0.038\%$；整体在 $\approx 0.04\text{–}0.05\%$）。
- **SPICE 对比（完整器件模型）：** 正确仿真应给出 $I_{OUT} \approx 0.99\ \mathrm{mA}$、$R_o$ 与手算结果吻合在 $\pm 20\%$ 以内（ngspice 在 $5\ \mathrm{V}$ 处为 $11.4\ \mathrm{M\Omega}$），以及有源区内 $5\ \mathrm{V}$ 变化对应的 $\Delta I_{OUT}/I_{OUT} \approx 0.04\text{–}0.05\%$。
- **$\beta_F$ 灵敏度（$\beta_F: 200 \to 100$）：** 应体现 $I_{OUT}$ 变化极小（$|\Delta I_{OUT}/I_{OUT}| \ll 0.1\%$）：手算约 $-0.015\%$，SPICE 在 $V_{OUT} = 1\text{–}15\ \mathrm{V}$ 范围内约在 $-0.03\%$ 至 $+0.07\%$ 之间（如 $2\ \mathrm{V}$ 处约 $-0.02\%$、$5\ \mathrm{V}$ 处约 $0\%$，因 $R_o$ 降至约 $6.3\ \mathrm{M\Omega}$）。
- **大信号 $I_{OUT}$–$V_{OUT}$ 曲线（$0$ 至 $15\ \mathrm{V}$）：** 应显示拐点（约 $0.85\text{–}0.9\ \mathrm{V}$）以上在约 $1.0\ \mathrm{mA}$ 处高度平坦、拐点以下因 $Q_2$ 饱和急剧下降、在约 $0.67\ \mathrm{V}$ 处过零，并在 $V_{OUT} = 0$ 处因 $Q_2$ 基集结正偏达到约 $-1.0\ \mathrm{mA}$ 的反向电流。
- **原则性错误（对应部分不得分）：** 将输出电阻误算为 $r_o$ 或 $\beta_0 r_o$ 量级；给出约 $1\%$ 量级的 $\beta_F$ 灵敏度（简单双管电流镜误差）；或在 $0\text{–}15\ \mathrm{V}$ 扫描中遗漏约 $0.85\ \mathrm{V}$ 以下的饱和与电流反向区。
