- **手工分析（忽略基极电流，$V_T = 26\ \mathrm{mV}$）：** 两个完全相同的二极管连接输入管（$Q_1$、$Q_2$）与三个完全相同的输出管（$Q_3$–$Q_5$）共用同一 $V_{BE}$，镜像比为 $3/2$。将 $I_{IN} = (15\ \mathrm{V} - V_{BE})/10\ \mathrm{k\Omega} = 2I_{C1}$ 与 $V_{BE} = V_T\ln(I_{C1}/I_S)$ 迭代求解，得 $V_{BE} \approx 0.668\ \mathrm{V}$（$0.6679\ \mathrm{V}$），$I_{IN} \approx 1.433\ \mathrm{mA}$（每管 $I_{C1} \approx 0.717\ \mathrm{mA}$）；无厄利失配时（$V_{OUT} = V_{BE}$）输出电流 $I_{OUT0} = \frac{3}{2}I_{IN} \approx 2.150\ \mathrm{mA}$（$2.1498\ \mathrm{mA}$）。
  - **考虑厄利效应的输出电流（$V_A = 130\ \mathrm{V}$）：** 按 $I_{OUT} = I_{OUT0}[1 + (V_{OUT} - V_{BE})/V_A]$（用未舍入中间值计算）：
    - $V_{OUT} = 1\ \mathrm{V}$：$2.155\ \mathrm{mA}$
    - $V_{OUT} = 5\ \mathrm{V}$：$2.221\ \mathrm{mA}$
    - $V_{OUT} = 30\ \mathrm{V}$：$2.635\ \mathrm{mA}$
    （若采用以 $V_{CE}$ 为基准的比值形式 $I_{OUT0}(1 + V_{OUT}/V_A)/(1 + V_{BE}/V_A)$，则得 $2.155$、$2.221$、$2.632\ \mathrm{mA}$，差别在 $0.1\%$ 以内。）
  - **输出电阻：** 由于 $r_b = 0$ 且 $r_\mu \to \infty$，小信号下输出端电压变化不会耦合回公共基极节点（$v_{be} = 0$），故
    $$R_o = r_{o3}\parallel r_{o4}\parallel r_{o5} = \left(\frac{\partial I_{OUT}}{\partial V_{OUT}}\right)^{-1} = \frac{V_A}{I_{OUT0}} = \frac{V_A + V_{OUT} - V_{BE}}{I_{OUT}} \approx 60.5\ \mathrm{k\Omega}$$
    （在正向放大区内不随 $V_{OUT}$ 变化；对应恒定斜率 $dI_{OUT}/dV_{OUT} \approx 16.54\ \mu\mathrm{A/V}$）。

- **SPICE 比较（ngspice Gummel-Poon 模型，`IS = 5e-15`、`BF = 200`、`VAF = 130`，默认 $27\ ^\circ\mathrm{C}$）：**
  - 仿真器计入了五个器件相同的基极电流（总计 $5I_{C1}/\beta_F$），使 $I_{C1}$ 与 $I_{OUT}$ 均乘以因子 $1/(1 + 2.5/\beta_F) = 1/1.0125 \approx 0.9877$（降低 $1.23\%$），得到 $I_{OUT} = 2.129\ \mathrm{mA}$（$1\ \mathrm{V}$）、$2.195\ \mathrm{mA}$（$5\ \mathrm{V}$）、$2.603\ \mathrm{mA}$（$30\ \mathrm{V}$）。
  - SPICE 的 Gummel-Poon 厄利因子为 $1/q_b = 1 - V_{BC}/V_{AF} = 1 + (V_{CE} - V_{BE})/V_{AF}$：对二极管连接的 $Q_1$、$Q_2$（$V_{BC} = 0$）恒为 $1$，对 $Q_3$–$Q_5$ 则与手算因子 $1 + (V_{OUT} - V_{BE})/V_A$ 完全一致。仿真电流比 $I_{OUT,\mathrm{hand}}/1.0125$（$2.129$、$2.194$、$2.602\ \mathrm{mA}$）略高约 $+0.03\%$，源于默认 $27\ ^\circ\mathrm{C}$ 下的热电压（$V_T = 25.865\ \mathrm{mV}$，低于题给 $26\ \mathrm{mV}$）使 $V_{BE}$ 降低约 $3.8\ \mathrm{mV}$（至 $0.6641\ \mathrm{V}$），从而使 $I_{IN}$ 与 $V_{OUT} - V_{BE}$ 略微增大。将仿真温度设为 $28.57\ ^\circ\mathrm{C}$（$V_T = 26.00\ \mathrm{mV}$）时，ngspice 给出 $2.129$、$2.194$、$2.602\ \mathrm{mA}$（偏差在 $0.003\%$ 以内）。
  - 仿真得到的斜率 $dI_{OUT}/dV_{OUT}$ 在 $V_{OUT} = 1\text{–}30\ \mathrm{V}$ 内恒为 $16.34\ \mu\mathrm{A/V}$，对应恒定输出电阻 $R_o = 61.2\ \mathrm{k\Omega}$（$61.21\ \mathrm{k\Omega}$），比手算高约 $1.2\%$，原因正是有限基极电流使 $I_{OUT0}$ 降低了 $1.23\%$。

## 评分说明

正确解答需给出镜像比 $3/2$、手算结果（$I_{OUT} = 2.155$、$2.221$、$2.635\ \mathrm{mA}$，容差 $\pm 1.5\%$，涵盖以 $V_{BC}$ 或 $V_{CE}$ 为基准的厄利公式以及取 $V_{BE} \approx 0.7\ \mathrm{V}$ 的估算；$R_o \approx 60\text{–}62\ \mathrm{k\Omega}$），以及在 $\approx 2\%$ 以内吻合的 SPICE 仿真结果（具体为 $I_{OUT} \approx 2.13$、$2.19$、$2.60\ \mathrm{mA}$ 与 $R_o \approx 61.2\ \mathrm{k\Omega}$，并能用有限基极电流解释约 $-1.2\%$ 的电流下降与 $+1.2\%$ 的输出电阻升高）。镜像比误作 $1:1$ 或 $3:1$，或将 $R_o$ 误作单管 $r_o$（约 $180\ \mathrm{k\Omega}$），均属错误。
