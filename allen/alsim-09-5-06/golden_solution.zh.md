# 参考答案 - alsim-09-5-06

### 手工分析目标（SCORE 最高 80 分）

- **最小开环增益：** 单位增益跟随器的静态增益误差为 $1/(1 + A_0) \le 2\,\%$，由此推得 $A_0 \ge 49$（约 $33.8\text{ dB}$，即约 $34\text{ dB}$）。实际设计中应取 $A_0 \gtrsim 60\text{ dB}$，使静态误差可忽略（$< 0.1\,\%$），从而把几乎全部 $2\,\%$ 误差预算留给动态建立。
- **线性建立预算：** 当 $\text{GBW} = 10\text{ MHz}$ 时，单极点闭环时间常数为 $\tau = 1/(2\pi\,\text{GBW}) = 15.9\text{ ns}$；线性建立到 $2\,\%$ 需要 $\tau\ln 50 = 3.91\tau \approx 62\text{ ns}$（相位裕度约 $60^\circ$ 的两极点响应与此相近），仅留给大信号压摆约 $35\text{–}40\text{ ns}$。若将 GBW 提高至 $15\text{–}17\text{ MHz}$，线性建立时间可缩至约 $37\text{–}42\text{ ns}$。
- **压摆与功耗预算：** 在单 $5\text{ V}$ 电源下，$2\text{ mW}$ 标称功耗允许的总静态电流为 $I_{DDQ} \le 400\ \mu\mathrm{A}$。采用固定尾电流 A 类密勒补偿输入级时，压摆率为 $\text{SR} = I_{\text{tail}}/C_c = 2\pi\,\text{GBW}\cdot V_{ov1} \approx 11\text{–}30\text{ V/}\mu\mathrm{s}$（后文仿真对照实测为 $11.3\text{–}11.7\text{ V/}\mu\mathrm{s}$），$3\text{–}4\text{ V}$ 阶跃仅压摆就需 $> 240\text{ ns}$，无法满足 $100\text{ ns}$ 指标。因此必须使大信号压摆电流远大于静态电流：采用推挽 **AB 类输出级**，并配合 **AB 类/自适应偏置输入级或压摆率增强器（SRE）**，在大阶跃期间动态注入密勒节点电流。
- **$C_L = 10\text{ pF}$ 时的 GBW、稳定性与输出级尺寸：** 采用对称分裂密勒补偿 $C_c = C_{cp} + C_{cn}$（如 $2 \times 1.8\text{ pF} = 3.6\text{ pF}$）时，$\text{GBW} = g_{m1}/(2\pi C_c) \ge 10\text{ MHz}$ 要求 $g_{m1} \ge 226\ \mu\mathrm{S}$（为实现 $15\text{–}17\text{ MHz}$ 需约 $370\text{–}420\ \mu\mathrm{S}$）。为保证 $\text{PM} \ge 60^\circ$，输出极点需满足 $f_{p2} \approx g_{m,\text{out}}/(2\pi C_L) \ge 2.2\,\text{GBW}$，即
  $$g_{m,\text{out}} \ge 2.2 \times 2\pi(10\text{ MHz})(10\text{ pF}) = 1.38\text{ mS} \approx 1.4\text{ mS}.$$
  在交流同相驱动的推挽 AB 类输出级中，静态小信号输出跨导为两管之和 $g_{m,\text{out}} = g_{mn} + g_{mp}$。为使单管也达到 $g_m \gtrsim 1.4\text{ mS}$（保证单边大信号驱动与 $15\text{–}17\text{ MHz}$ GBW 下的充足相位裕度），同时将过驱动电压控制在 $V_{ov} \approx 0.2\text{–}0.25\text{ V}$（BSIM3v3 下 $V_{dsat} \approx 0.19\text{ V}$）以获得轨到轨输出摆幅，每个输出管需要 $g_m/I_D \approx 7\text{–}9\text{ V}^{-1}$：按题给工艺平方律参数（$k'_n = 113$、$k'_p = 38\ \mu\mathrm{A/V^2}$）在 $I_{DQ} \approx 175\text{–}200\ \mu\mathrm{A}$ 下，对应 NMOS $W/L \approx 45\text{–}50$、PMOS $W/L \approx 125\text{–}150$（单管 $g_{mn} \approx g_{mp} \approx 1.4\text{–}1.65\text{ mS}$，推挽静态总跨导 $g_{m,\text{out}} = g_{mn} + g_{mp} \approx 2.8\text{–}3.2\text{ mS}$）。若输出管过小（如 NMOS $W/L = 10\text{–}15$、PMOS $30\text{–}40$），在 $150\text{–}200\ \mu\mathrm{A}$ 下单管跨导仅 $0.58\text{–}0.82\text{ mS}$（下界处即便相加也仅 $1.17\text{ mS}$ 平方律 / $1.03\text{ mS}$ BSIM3v3，单管达 $1.38\text{ mS}$ 则需 $560\text{–}850\ \mu\mathrm{A}$，超出 $400\ \mu\mathrm{A}$ 总电流预算），且 $V_{ov} \approx 0.5\text{ V}$ 会严重压缩轨到轨饱和摆幅。
- **轨到轨输入与输出：** 并联互补 NMOS/PMOS 差分对加恒定 $g_m$ 电流转向开关可实现 $0\text{–}5\text{ V}$ 全范围 ICMR；带 Monticelli 浮置 AB 类控制的共源推挽输出级（`MOP`、`MON`）在 $10\text{ pF}$ 纯容性负载下可摆动至距各电源轨约 $0.07\text{–}0.22\text{ V}$ 以内。

### 经 AMI C5 0.5 µm BSIM3v3 仿真验证的参考设计与 SCORE

采用 MOSIS AMI C5 BSIM3v3 模型（`TOX = 13.9 nm`，$V_{TH0,n} = +0.670\text{ V}$，$V_{TH0,p} = -0.921\text{ V}$），在 `ngspice` 中完成了完整参考设计仿真：恒定 $g_m$ 互补轨到轨输入级 + 电流镜求和级 + Monticelli 浮置 AB 类输出级（`MOP` $90\ \mu\mathrm{m}/0.6\ \mu\mathrm{m}$、`MON` $30\ \mu\mathrm{m}/0.6\ \mu\mathrm{m}$）+ 对称分裂密勒补偿（$2 \times 1.8\text{ pF}$、$1\text{ k}\Omega$）+ 限流宽死区互补压摆率增强器（$|V_{id}| > 0.5\text{ V}$ 启动），完整原理图、网表与曲线见详细解答：

| 指标（$V_{DD} = 5\text{ V}$，$C_L = 10\text{ pF}$） | 设计要求 | AMI C5 BSIM3v3 仿真结果 | SCORE 分项 |
|---|---|---|---|
| $2\,\%$ 建立时间 / $100\text{ ns}$ 处误差 | $< 100\text{ ns}$ 至 $2\,\%$ | $3\text{ V}$ 阶跃（$1\leftrightarrow 4\text{ V}$）：$84.4 / 53.5\text{ ns}$（$100\text{ ns}$ 误差 $0.30\,\% / 0.21\,\%$）<br>$4\text{ V}$ 阶跃（$0.5\leftrightarrow 4.5\text{ V}$）：$89.1 / 65.3\text{ ns}$（$100\text{ ns}$ 误差 $0.29\,\% / 0.32\,\%$）<br>$0.2\text{ V}$ 阶跃（$2.4\leftrightarrow 2.6\text{ V}$）：$41.7 / 39.3\text{ ns}$（$100\text{ ns}$ 误差 $0.30\,\%$） | $20\min[1,(2/0.32)^2] = \mathbf{20.00}$ |
| 静态功耗 | 标称 $\le 2\text{ mW}$ | $V_{CM} = 2.5\text{ V}$ 时 $1.66\text{ mW}$（$I_{DDQ} = 332.3\ \mu\mathrm{A}$；$0\text{–}5\text{ V}$ 全范围 $1.66\text{–}1.76\text{ mW}$） | $20\min[1,(2/1.66)^2] = \mathbf{20.00}$ |
| 开环 GBW（及 $A_0$、相位裕度） | $> 10\text{ MHz}$ | 标称 $17.05\text{ MHz}$（$A_0 = 77.2\text{ dB}$，$\text{PM} = 61.9^\circ$）；$0\text{–}5\text{ V}$ 全范围 $11.28\text{–}17.81\text{ MHz}$ | $10\min[1,17.05/10] = \mathbf{10.00}$ |
| 输入共模范围（ICMR） | 轨到轨（$5\text{ V}$） | $0.00\text{–}5.00\text{ V} = 5.00\text{ V}$（全范围 $A_0 \ge 71.7\text{ dB}$、$\text{GBW} \ge 11.3\text{ MHz}$、$\text{PM} \ge 61.6^\circ$） | $20\min[1,5.00/5] = \mathbf{20.00}$ |
| 输出摆幅（$C_L = 10\text{ pF}$） | 轨到轨（$5\text{ V}$） | $0.070\text{–}4.870\text{ V} = 4.80\text{ V}$（单位增益斜率 $\ge 0.98$，对应 $A_v \ge 34\text{ dB}$）<br>*（开环 $A_0 \ge 34\text{ dB}$：$4.86\text{ V}$；双管严格饱和 $V_{DS} \ge V_{DS,\text{sat}}$：$4.55\text{ V}$）* | $10\min[1,4.80/5] = \mathbf{9.60}$ |
| **总分 SCORE** | **满分 80** | — | **79.6 / 80** *（开环 79.7 / 严格饱和 79.1）* |

## 评分说明

满分答案应给出在 MOSIS AMI C5 $0.5\ \mu\mathrm{m}$ BSIM3v3 工艺下实现的轨到轨输入/轨到轨输出运放的清晰标注晶体管级原理图，由 $2\,\%$ 建立精度正确推导出最小开环增益（$A_0 \ge 49$，约 $34\text{ dB}$），输出级尺寸与题给工艺参数自洽（在 $400\ \mu\mathrm{A}$ 总电流预算内满足 $C_L = 10\text{ pF}$ 下的 $g_{m,\text{out}} \gtrsim 1.4\text{ mS}$ 与低 $V_{dsat}$ 摆幅要求），并提供每一项 SCORE 指标的计算机仿真验证：带 $C_L = 10\text{ pF}$ 的单位增益阶跃响应在 $< 100\text{ ns}$ 内建立到 $2\,\%$（明确给出阶跃幅度，包含数伏级大信号阶跃）、带 $10\text{ pF}$ 负载时 $\text{GBW} \ge 10\text{ MHz}$ 且具有足够相位裕度（$\gtrsim 45^\circ$）、静态功耗约 $2\text{ mW}$（在约 $10\,\%$ 以内或更低）、ICMR 接近 $0\text{–}5\text{ V}$、输出摆幅接近 $0\text{–}5\text{ V}$ 并说明判定标准，且 SCORE 按实测仿真数据准确计算（满分 80）。任何满足全部指标的电路拓扑（自适应偏置、AB 类输入、压摆率增强器、折叠共源共栅或电流镜求和、Monticelli 或其他 AB 类输出级）均可接受。扣分/错误情况：声称 $400\ \mu\mathrm{A}$ 以内的固定尾电流 A 类输入级可在 $100\text{ ns}$ 内对 $10\text{ pF}$ 完成数伏阶跃压摆；测量 GBW 或建立时间时未接 $10\text{ pF}$ 负载；所给尺寸在题给工艺参数下无法达到宣称的跨导或轨到轨裕量；缺少任意一项 SCORE 指标的仿真依据；功耗远超 $2\text{ mW}$ 却未计入 SCORE 惩罚；或 SCORE 与报告数值不一致。
