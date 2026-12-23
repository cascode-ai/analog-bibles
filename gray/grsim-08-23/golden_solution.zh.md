# 参考答案 - grsim-08-23

- **偏置电流与直流工作点：** $M_2$（二极管连接，$\tfrac12\mu_pC_{ox}(W/L)_2 = 300\ \mu\mathrm{A/V^2}$）与 $R_1 = 10\ \mathrm{k}\Omega$ 满足 $300\ \mu\mathrm{A/V^2}\,(V_{SG2} - 0.8)^2 = (5 - V_{SG2})/10\ \mathrm{k}\Omega \Rightarrow V_{SG2} = 1.828\ \mathrm{V}$（约 $1.83\ \mathrm{V}$），$I_{D2} = 317.2\ \mu\mathrm{A}$（约 $317\ \mu\mathrm{A}$）。$M_3$、$M_5$ 对其完全镜像（$W/L = 20/1$ 相同，$\lambda_p = 0$）：$I_{D3} = I_{D5} = 317.2\ \mu\mathrm{A}$。因 $V_{GD6} = 0\ \mathrm{V}$，$M_1$ 的漏极电压等于 $V_o$，故 $M_4$ 的 $V_{DS4} = 0$，直流电流 $I_{D4} = 0$。于是 $I_{D1} = I_{D6} = 317.2\ \mu\mathrm{A}$（约 $317\ \mu\mathrm{A}$），$V_{GS1} = V_{GS6} = 0.8 + \sqrt{317.2/600} = 1.527\ \mathrm{V}$（约 $1.53\ \mathrm{V}$），因此 $V_i = V_o = 1.527\ \mathrm{V}$（$M_1$、$M_6$ 处于饱和区）。
- **$M_4$ 的受控电阻（计入体效应）：** 在 $V_{DS4} = 0$ 处，$M_4$ 为线性区（triode region）电阻 $R_4 = 1/[\mu_nC_{ox}(W/L)_4(V_{GS4} - V_{t4})]$，其中 $\mu_nC_{ox}(W/L)_4 = 150\ \mu\mathrm{A/V^2}$，衬底接地时的阈值电压为 $V_{t4} = 0.8 + 0.5(\sqrt{0.6 + 1.527} - \sqrt{0.6}) = 1.142\ \mathrm{V}$（约 $1.14\ \mathrm{V}$）。
  - $V_c = 3\ \mathrm{V}$：$V_{GS4} - V_{t4} = 0.331\ \mathrm{V}$，$R_4 = 20.14\ \mathrm{k}\Omega$（约 $20.1\ \mathrm{k}\Omega$）。
  - $V_c = 4\ \mathrm{V}$：$V_{GS4} - V_{t4} = 1.331\ \mathrm{V}$，$R_4 = 5.01\ \mathrm{k}\Omega$。
- **小信号电压增益与输出电阻（手算 / ngspice）：** $g_{m1} = g_{m6} = 2I_D/V_{ov} = 0.8725\ \mathrm{mS}$（约 $0.872\ \mathrm{mS}$）；在 $V_{DS4} = 0$ 处 $g_{m4} = g_{mb4} = 0$。精确节点方程给出同相增益 $v_o/v_i = g_{m1}(R_4 - 1/g_{m6}) = g_{m1}R_4 - 1$：
  - $V_c = 3\ \mathrm{V}$：$v_o/v_i = 16.57 \approx 16.6$（ngspice：$16.57$）。
  - $V_c = 4\ \mathrm{V}$：$v_o/v_i = 3.370 \approx 3.37$（ngspice：$3.370$）。
  - 输出电阻：令 $v_i = 0$ 得 $i_{d1} = 0$，从而 $v_a = v_o$，$M_6$ 等效为二极管连接器件，故 $R_{\text{out}} = 1/g_{m6} = 1.146\ \mathrm{k}\Omega \approx 1.15\ \mathrm{k}\Omega$（ngspice：$1.146\ \mathrm{k}\Omega$），与 $V_c$ 无关。
- **大信号传输特性（ngspice 直流扫描）：**
  - $V_i$ 较低时（$V_i \le 0.8\ \mathrm{V}$，$M_1$ 截止）：$M_6$ 在线性区吸收 $I_{D3} + I_{D5}$。$V_c = 3\ \mathrm{V}$ 时，$M_4$ 在 $300\ \mu\mathrm{A}$ 处饱和并把 $M_3$ 推入线性区（$V_a = 4.21\ \mathrm{V}$），$M_6$ 被强驱动，故 $V_o = 0.15\ \mathrm{V}$；$V_c = 4\ \mathrm{V}$ 时，$M_4$ 在线性区导通更强，使 $V_a$ 低得多（$1.91\ \mathrm{V}$），$M_6$ 过驱动减小，因此输出稳定在更高的 $V_o = 0.69\ \mathrm{V}$。
  - 工作点附近（$V_i = V_o = 1.527\ \mathrm{V}$）：两条曲线分别以斜率 $16.6$（$V_c = 3\ \mathrm{V}$）和 $3.37$（$V_c = 4\ \mathrm{V}$）同相上升。增益更高的 $V_c = 3\ \mathrm{V}$ 档位线性输入范围窄得多，因为 $M_4$ 在 $V_i \approx 1.537\ \mathrm{V}$ 即夹断进入饱和区（而 $V_c = 4\ \mathrm{V}$ 时到 $V_i \approx 1.746\ \mathrm{V}$ 才进入饱和区）。
  - $V_i$ 较大时：$M_1$ 把节点 $a$ 拉低，$M_6$ 截止，$M_5$ 的电流必须经 $M_4$ 和 $M_1$ 流走。$V_c = 3\ \mathrm{V}$ 时，$M_4$ 在低于 $317\ \mu\mathrm{A}$ 处饱和，使 $M_5$ 进入线性区、$V_o$ 维持高电平：在 $V_i \approx 1.61\ \mathrm{V}$ 处达到峰值 $4.84\ \mathrm{V}$，随后缓降至 $V_i = 3\ \mathrm{V}$ 时的 $4.37\ \mathrm{V}$（$V_i = 5\ \mathrm{V}$ 时为 $4.12\ \mathrm{V}$）。$V_c = 4\ \mathrm{V}$ 时，输出在 $V_i \approx 1.78\ \mathrm{V}$ 附近达到峰值 $4.16\ \mathrm{V}$ 后，$M_4$ 重回线性区并仅需约 $0.87\ \mathrm{V}$ 压降即可流过全部 $317\ \mu\mathrm{A}$，于是 $V_o$ 回落至 $V_i = 3\ \mathrm{V}$ 时的 $1.12\ \mathrm{V}$（$V_i = 5\ \mathrm{V}$ 时为 $0.93\ \mathrm{V}$，明显非单调）。

![Vc = 3 V（蓝色实线）和 Vc = 4 V（橙色虚线）时输出电压 Vo 随输入电压 Vi（0 至 3 V）变化的曲线：两条曲线均以斜率 16.6 和 3.37 经过工作点（1.527 V，1.527 V）；低输入平台分别为 0.15 V（3 V）和 0.69 V（4 V）；高输入时 3 V 曲线达峰值 4.84 V 后缓降至 4.37 V，4 V 曲线达峰值 4.16 V 后回落至 1.12 V](/q/grsim-08-23/solution-transfer.zh.svg)

## 评分说明

- **预期数值范围：**
  - 偏置电流与直流工作点：$I_{D1} = I_{D2} = I_{D3} = I_{D5} = I_{D6} \approx 317\ \mu\mathrm{A}$，$I_{D4} = 0$，$V_{SG2} \approx 1.83\ \mathrm{V}$，$V_o = V_i \approx 1.53\ \mathrm{V}$。
  - 受控电阻 $R_4$（计入体效应，$V_{t4} \approx 1.14\ \mathrm{V}$）：$V_c = 3\ \mathrm{V}$ 时约 $20.1\ \mathrm{k}\Omega$，$V_c = 4\ \mathrm{V}$ 时约 $5.0\ \mathrm{k}\Omega$。
  - 小信号电压增益（同相）：$V_c = 3\ \mathrm{V}$ 时 $v_o/v_i \approx 16.0\text{–}17.0$（精确值 $16.57$），$V_c = 4\ \mathrm{V}$ 时约 $3.3\text{–}3.4$（精确值 $3.37$）。
  - 输出电阻：两种情况下 $R_{\text{out}} = 1/g_{m6} \approx 1.1\text{–}1.2\ \mathrm{k}\Omega$（精确值 $1.15\ \mathrm{k}\Omega$），与 $V_c$ 无关。
  - SPICE 对比：在 $V_i \approx 1.527\ \mathrm{V}$ 处的 level-1 仿真应与手算偏置电流、增益和输出电阻高度一致（误差在约 $1\text{–}2\%$ 以内）。
  - 单向二端口电压并联反馈近似说明：若忽略经 $R_4$ 的直接前馈（$y_{21f} = -1/R_4$），得到 $v_o/v_i = (g_mR_4)^2/(1+g_mR_4) \approx 16.6$（$3\ \mathrm{V}$）和 $3.56$（$4\ \mathrm{V}$），以及 $R_{\text{out}} = R_4/(1+g_mR_4) \approx 1.08\ \mathrm{k}\Omega$（$3\ \mathrm{V}$）和 $0.93\ \mathrm{k}\Omega$（$4\ \mathrm{V}$）；若作为近似手算并说明与 SPICE 的差异（尤其在 $V_c = 4\ \mathrm{V}$ 处），可予认可。
- **大信号传输特性图：** SPICE 曲线应在工作点 $(1.53\ \mathrm{V},\ 1.53\ \mathrm{V})$ 附近同相且单调、斜率与小信号增益一致，给出低 $V_i$ 时的平台（$V_c = 3\ \mathrm{V}$ 约 $0.15\ \mathrm{V}$，$V_c = 4\ \mathrm{V}$ 约 $0.69\ \mathrm{V}$），并正确反映大 $V_i$ 下的峰值与回落（$V_c = 3\ \mathrm{V}$ 峰值约 $4.84\ \mathrm{V}$ 并缓降至 $V_i = 3\ \mathrm{V}$ 时的约 $4.4\ \mathrm{V}$；$V_c = 4\ \mathrm{V}$ 峰值约 $4.16\ \mathrm{V}$ 后大幅非单调回落至约 $1.1\ \mathrm{V}$）。
- **常见扣分项：** 忽略 $M_4$ 的体效应（会得到 $R_4 \approx 9.9\ \mathrm{k}\Omega / 4.0\ \mathrm{k}\Omega$ 和增益约 $7.6 / 2.5$，由于题给 $\gamma_n$ 和 $2\phi_f$，属建模错误）；增益符号误为反相；遗漏 SPICE 对比或大信号传输特性作图。
