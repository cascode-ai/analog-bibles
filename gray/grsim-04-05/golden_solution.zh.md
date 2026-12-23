- **手算输出电阻：** $R_o \approx 366\ \mathrm{M\Omega}$（使用未舍入的中间值；按 $g_m r_o^2$ 近似为 $365\ \mathrm{M\Omega}$）。
  - 有效尺寸：$L_{\mathrm{eff}} = L_{\mathrm{drawn}} - 2L_d - X_d = 1 - 2(0.09) - 0 = 0.82\ \mu\mathrm{m}$，因此 $W/L_{\mathrm{eff}} = 100/0.82 = 121.95$。
  - 取 $I_D = I_{IN} = 100\ \mu\mathrm{A}$、$k' = 194\ \mu\mathrm{A/V^2}$、$\lambda = 0.0244\ \mathrm{V^{-1}}$，忽略体效应（$\gamma = 0 \implies g_{mb} = 0$）：
    $$V_{ov} = \sqrt{\frac{2I_D}{k'(W/L_{\mathrm{eff}})}} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(194\ \mu\mathrm{A/V^2})(100/0.82)}} = 0.0919\ \mathrm{V},$$
    $$g_m = \frac{2I_D}{V_{ov}} = 2.175\ \mathrm{mS}, \qquad r_o = \frac{1}{\lambda I_D} = 409.8\ \mathrm{k\Omega}$$
    （若用精确的 $\lambda = (dX_d/dV_{DS})/L_{\mathrm{eff}} = 0.02/0.82\ \mathrm{V^{-1}}$，则 $r_o = 410.0\ \mathrm{k\Omega}$，$R_o = 366.5\ \mathrm{M\Omega}$）。
  - 小信号输出电阻（$M_1$ 相当于接在 $M_2$ 源极的负反馈电阻 $r_{o1}$）：
    $$R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1} = 409.8\ \mathrm{k\Omega}\,(1 + 891.5) + 409.8\ \mathrm{k\Omega} = 366.2\ \mathrm{M\Omega} \approx 366\ \mathrm{M\Omega}.$$
- **SPICE 验证（ngspice Level-1：`VTO = 0.6`、`KP = 194u`、`LAMBDA = 0.0244`、`GAMMA = 0`，取 `L = 0.82u` 或取 `L = 1u` 并设 `LD = 0.09u`）：**
  - 在 $V_{OUT} = 2\ \mathrm{V}$ 处：$V_{G2} = 1.382\ \mathrm{V}$，$V_{DS1} = 0.692\ \mathrm{V}$，$I_{OUT} = 100.0\ \mu\mathrm{A}$，$R_o = 390\ \mathrm{M\Omega}$（`.tf` 与 $1.5\text{–}2.5\ \mathrm{V}$ 直流斜率一致，斜率 $2.56\ \mathrm{nA/V}$）。在 $V_{OUT} = 1\text{–}3\ \mathrm{V}$ 范围内，$R_o$ 由 $376\ \mathrm{M\Omega}$（$1\ \mathrm{V}$）平滑增至 $404\ \mathrm{M\Omega}$（$3\ \mathrm{V}$）。
  - $2\ \mathrm{V}$ 处仿真 $R_o$ 比简化手算高 $6.5\%$，因为 Level-1 模型中 $r_o = (1 + \lambda V_{DS})/(\lambda I_D)$，且在给定 $I_D$ 下 $g_m \propto \sqrt{1 + \lambda V_{DS}}$，使 $g_{m2}r_{o1}r_{o2}$ 乘以因子 $(1 + \lambda V_{DS1})(1 + \lambda V_{DS2})^{3/2} = 1.066$。
- **$I_{OUT}$–$V_{OUT}$ 特性曲线（$0$ 至 $3\ \mathrm{V}$）：**
  - **$V_{OUT} < 0.097\ \mathrm{V}$（$\approx V_{ov} \approx 0.09\text{–}0.10\ \mathrm{V}$）：** $M_1$ 和 $M_2$ 均处于线性区（triode region），$I_{OUT}$ 从 $0$ 急剧升至 $98.6\ \mu\mathrm{A}$（$M_1$ 在 $V_{DS1} = V_{ov} \approx 0.091\ \mathrm{V}$ 处进入有源区，同时线性区的 $M_2$ 分担约 $V_{DS2} \approx 6\ \mathrm{mV}$ 压降）。
  - **$0.097\ \mathrm{V} < V_{OUT} < 0.782\ \mathrm{V}$（$V_{OUT(\min)} = V_t + 2V_{ov} \approx 0.78\ \mathrm{V}$）：** $M_1$ 处于有源区、$M_2$ 处于线性区，$I_{OUT}$ 以接近简单电流镜的输出电阻 $R_o \approx r_{o1} \approx 0.42\text{–}0.52\ \mathrm{M\Omega}$（斜率约 $2.3\ \mu\mathrm{A/V}$）从 $98.6\ \mu\mathrm{A}$ 缓慢升至 $100.0\ \mu\mathrm{A}$。
  - **$V_{OUT} > 0.782\ \mathrm{V}$：** $M_1$ 和 $M_2$ 均处于有源区，$I_{OUT} \approx 100.0\ \mu\mathrm{A}$ 呈平坦的共源共栅平台，斜率仅为约 $2.7\ \mathrm{nA/V}$（手算）/ $2.6\ \mathrm{nA/V}$（ngspice，$2\ \mathrm{V}$ 处）。

![MOS 共源共栅电流镜在 0 至 3 V 范围内的 ngspice IOUT–VOUT 特性曲线，标出 0.097 V 和 0.782 V 转折点及 100 μA 附近局部放大](/q/grsim-04-05/solution-iv.zh.svg)

## 评分说明

- **手算 $R_o$：** 正确推导需得到 $R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1} \approx g_m r_o^2$，并给出 $R_o \approx 350\text{–}380\ \mathrm{M\Omega}$（未舍入简化手算值为 $366\ \mathrm{M\Omega}$）。若手算在选定有源区工作点 $V_{OUT} \in [1, 3]\ \mathrm{V}$ 处保留 $(1 + \lambda V_{DS})$ 因子，结果最高至约 $405\ \mathrm{M\Omega}$ 同样正确。
- **SPICE 比较：** Level-1 仿真与手算结果在 $\pm 15\%$ 以内吻合即判正确（$V_{OUT} = 1\text{–}3\ \mathrm{V}$ 内为 $376\text{–}404\ \mathrm{M\Omega}$，$2\ \mathrm{V}$ 处为 $390\ \mathrm{M\Omega}$，反映 Level-1 的 $\lambda$ 约定与所选工作点）。
- **$I_{OUT}$–$V_{OUT}$ 曲线（$0\text{–}3\ \mathrm{V}$）：** 需体现约 $0.09\text{–}0.10\ \mathrm{V}$ 以下的线性区急剧上升、至 $V_{OUT(\min)} = V_t + 2V_{ov} \approx 0.78\ \mathrm{V}$ 之间 $M_2$ 处于线性区的缓升段，以及 $0.78\ \mathrm{V}$ 以上位于约 $100\ \mu\mathrm{A}$ 的平坦平台。
- **原则性错误：** 给出 $R_o = r_o$ 或 $2r_o$、忽略横向扩散 $L_d$（直接用 $L = 1\ \mu\mathrm{m}$ 而非 $L_{\mathrm{eff}} = 0.82\ \mu\mathrm{m}$），或将共源共栅拐点标在 $2V_{ov} \approx 0.18\ \mathrm{V}$（那是高摆幅共源共栅电流镜而非本电路），均属错误。
