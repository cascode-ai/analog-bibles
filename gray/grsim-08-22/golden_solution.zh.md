# 参考答案 - grsim-08-22

- **偏置（$V_T = 26\ \mathrm{mV}$；$30\ \mathrm{k}\Omega$ 电阻中无直流电流，因此 $V_{G1} = V_o$）：** 基准支路（$10\ \mathrm{k}\Omega$、二极管连接的 $Q_2$ 和 $M_2$）流过 $I_{RB} \approx 0.325\ \mathrm{mA}$（$I_{E2} = I_{D2} \approx 0.322\ \mathrm{mA}$），使 $Q_1$ 基极位于 $V_{B1} \approx 1.75\ \mathrm{V}$；$Q_1$ 发射极（$M_1$ 漏极）位于 $V_X \approx 1.00\ \mathrm{V}$，故 $R_{L1}$ 流过 $4.00\ \mathrm{mA}$，同时 $Q_1$ 发射极电流 $I_{E1} \approx 0.318\ \mathrm{mA}$（$I_{C1} \approx 0.315\ \mathrm{mA}$）流入同一节点，因此 $M_1$ 吸收两者之和：$I_{D1} = I_{R_{L1}} + I_{E1} \approx 4.00 + 0.32 = 4.32\ \mathrm{mA}$（若在基准支路忽略 $I_{B1}$ 则为 $4.31\ \mathrm{mA}$）。由 $I_{D1}$ 确定 $V_o = V_{GS1} = 0.6 + \sqrt{4.32/30} \approx 0.979\ \mathrm{V}$（约 $0.98\ \mathrm{V}$）；$I_{C3} = \alpha V_o/1\ \mathrm{k}\Omega \approx 0.970\ \mathrm{mA}$；$Q_1$ 集电极位于 $V_{C1} \approx 1.76\ \mathrm{V}$（$Q_1$ 处于放大区但接近饱和；$M_1$ 因 $V_{DS1} = 1.00\ \mathrm{V} > V_{GS1} - V_t = 0.38\ \mathrm{V}$ 处于饱和区）。
- **小信号参数（$V_T = 26\ \mathrm{mV}$）：** $g_{m(M1)} = 22.8\ \mathrm{mS}$，$g_{m(Q1)} = 12.1\ \mathrm{mS}$（$r_{\pi 1} = 8.26\ \mathrm{k}\Omega$），$g_{m(Q3)} = 37.3\ \mathrm{mS}$（$r_{\pi 3} = 2.68\ \mathrm{k}\Omega$）；$Q_1$ 基极看到 $R_{b1} \approx 658\ \Omega$（忽略 $I_{B1}$ 时为 $655\ \Omega$，即 $10\ \mathrm{k}\Omega$ 与两只二极管连接器件并联）。
- **电压并联反馈（shunt–shunt feedback）二端口分析：** $f = -1/30\ \mathrm{k}\Omega$；输入端和输出端各计入 $30\ \mathrm{k}\Omega$ 负载的基本放大器从栅极到输出的开环电压增益 $v_o/v_g \approx -183.2$（共源级 $M_1$ 接入共源共栅级 $Q_1$、$10\ \mathrm{k}\Omega$ 负载与射极跟随器 $Q_3$），$a \approx -5.50\ \mathrm{M}\Omega$，环路增益 $T = af \approx 183$（精确开栅返回比 / SPICE：$T = 184$）。
- **闭环跨阻与输入输出阻抗（手算 / ngspice）：**
  - $v_o/i_i = a/(1+T) \approx -29.84\ \mathrm{k}\Omega$（理想值 $-30\ \mathrm{k}\Omega$；ngspice：$-29.84\ \mathrm{k}\Omega$）。
  - 环路增益 $T \approx 183$（二端口手算）/ $184$（ngspice 精确返回比）。
  - $R_{\text{in}} = 30\ \mathrm{k}\Omega/(1+T) \approx 163\ \Omega$（ngspice：$162.8\ \Omega$）。
  - $R_{\text{out}} = z_{oa}/(1+T) \approx 111\ \Omega/184.2 \approx 0.60\ \Omega$（ngspice：$0.603\ \Omega$）。
- **大信号传输特性（ngspice 直流扫描）：**
  - 线性区（$-95\ \mu\mathrm{A} \lesssim i_i \lesssim +33\ \mu\mathrm{A}$）：$v_o \approx 0.979\ \mathrm{V} - (29.8\ \mathrm{k}\Omega)\,i_i$。
  - 正向输入电流（$i_i \gtrsim +33\ \mu\mathrm{A}$）：$i_i$ 增大时，$Q_1$ 在约 $+20\ \mu\mathrm{A}$ 以上先进入饱和，输出继续下降直到在 $i_i \approx 0.98\ \mathrm{V}/30\ \mathrm{k}\Omega \approx +33\ \mu\mathrm{A}$ 处 $Q_3$ 截止（$v_o \approx 0.033\ \mathrm{V}$）。截止后，理想输入电流经 $R_F = 30\ \mathrm{k}\Omega$ 和 $R_{L3} = 1\ \mathrm{k}\Omega$ 直接流到地，故 $v_o$ 并非恒为 $0\ \mathrm{V}$，而是按 $v_o \approx (1\ \mathrm{k}\Omega)\,i_i$ 缓慢上升（例如 $i_i = 100\ \mu\mathrm{A}$ 时 $v_o = 0.10\ \mathrm{V}$）。
  - 负向输入电流（$i_i \lesssim -95\ \mu\mathrm{A}$）：$i_i$ 变为负值时，输出上升直到在 $i_i \approx -95\ \mu\mathrm{A}$ 附近 $Q_1$ 截止、$Q_3$ 仅经 $R_{L2} = 10\ \mathrm{k}\Omega$ 驱动，上限约为 $v_o \approx (5 - V_{BE3})(\beta+1)R_{L3}/[R_{L2}+(\beta+1)R_{L3}] \approx (5 - 0.81)/1.10 \approx 3.80\ \mathrm{V}$（ngspice 在 $-95\ \mu\mathrm{A}$ 处为 $3.80\ \mathrm{V}$，输入更负时仅以约 $0.09\ \mathrm{mV}/\mu\mathrm{A}$ 微弱下降；$i_i < -107\ \mu\mathrm{A}$ 时 $M_1$ 亦截止）。

![输出电压随输入电流（−200 µA 至 100 µA）变化的曲线：−95 µA 以下近乎恒定在 3.80 V，过零输入时 0.979 V 的斜率为 −29.8 kΩ 的直线，在 33 µA 处 Q3 截止时降到 0.033 V，之后按 (1 kΩ)·ii 缓慢上升](/q/grsim-08-22/solution-transfer.zh.svg)

## 评分说明

- **预期数值范围：** 采用 $V_T = 26\ \mathrm{mV}$ 或 SPICE 默认 $27\,^\circ\mathrm{C}$（$V_T = 25.86\ \mathrm{mV}$）、常规手算偏置近似（如 $V_{BE} \approx 0.7\ \mathrm{V}$），以及二端口电压并联环路增益（$T \approx 183$）或精确开栅返回比（$T \approx 184$）均可接受。
  - 直流工作点：$V_o \approx 0.97\text{–}0.99\ \mathrm{V}$（精确值 $0.979\ \mathrm{V}$），$I_{D1} \approx 4.3\ \mathrm{mA}$，$I_{C1} \approx 0.31\text{–}0.32\ \mathrm{mA}$。
  - 闭环跨阻：$v_o/i_i \approx -29.5\text{ 至 }-29.9\ \mathrm{k}\Omega$（精确值 $-29.84\ \mathrm{k}\Omega$）。
  - 环路增益：$T \approx 175\text{–}190$（精确值 $183\text{–}184$）。
  - 输入电阻：$R_{\text{in}} \approx 155\text{–}170\ \Omega$（精确值 $163\ \Omega$）。
  - 输出电阻：$R_{\text{out}} \approx 0.55\text{–}0.65\ \Omega$（精确值 $0.60\ \Omega$）。
  - SPICE 对比：仿真的小信号量应与手算结果在约 $5\%$ 以内一致。
- **大信号传输特性图：** SPICE 曲线应呈现过 $(0,\ 0.98\ \mathrm{V})$、斜率约 $-30\ \mathrm{k}\Omega$ 的线性段，在 $i_i \approx -95\ \mu\mathrm{A}$ 附近进入约 $3.8\ \mathrm{V}$ 的上限钳位（$Q_1$ 截止），以及在 $i_i \approx +33\ \mu\mathrm{A}$ 附近出现约 $0.03\ \mathrm{V}$ 的下限拐点（$Q_3$ 截止）并随后以 $+1\ \mathrm{k}\Omega$ 的微小正斜率直通上升（$v_o \approx i_i R_{L3}$）。
- **常见扣分项：** 跨阻符号误为正；将 $R_{\text{in}}$ 或 $R_{\text{out}}$ 误乘（而非除以）$1+T$；误判电压并联反馈类型；或遗漏 SPICE 对比或大信号传输特性作图。
