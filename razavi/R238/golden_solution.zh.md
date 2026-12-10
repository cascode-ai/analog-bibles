# 参考答案 - R238

## 参考答案

**教材勘误说明：** 因 $(W/L)_1=(W/L)_2=20/0.5$、$(W/L)_0=(W/L)_3=60/0.5$ 构成完全对称的共源共栅支路且 $I_{REF}=100\ \mu\mathrm{A}$，当 $V_{D3}=V_X$ 时标称输出电流必为 $I_{out,\mathrm{nom}}=I_{REF}=100\ \mu\mathrm{A}$，而非 $300\ \mu\mathrm{A}$（$3$ 倍宽长比属于共源共栅管 $M_0,M_3$，并不放大镜像比；原题中的「相对于 $300\ \mu\mathrm{A}$」系教材已知印刷笔误）。

假设四只 NMOS 均工作于饱和区且衬底接地，将 $V_{D3}$ 相对 $V_X$ 升高 $1\ \mathrm{V}$ 后，$I_{out}$ 相对 $100\ \mu\mathrm{A}$ 标称值的增量在计入体效应时约为 $45\text{–}47\ \mathrm{nA}$（略去 $g_{mb3}$ 时约为 $55\ \mathrm{nA}$）：

$$
\Delta I_{out}\approx\frac{1\ \mathrm{V}}{R_{out}},\qquad
R_{out}=r_{O2}+r_{O3}+(g_{m3}+g_{mb3})r_{O2}r_{O3}.
$$

由表 2.1 得 $\mu_nC_{ox}\approx134\ \mu\mathrm{A/V^2}$，从而 $g_{m3}\approx1.79\ \mathrm{mS}$、$r_{O2}\approx r_{O3}\approx100\ \mathrm{k}\Omega$，在允许饱和范围 $V_B\approx0.19\text{–}0.78\ \mathrm{V}$ 内（$g_{mb3}/g_{m3}\approx0.17\text{–}0.22$）计入体效应得 $R_{out}\approx21\text{–}22\ \mathrm{M}\Omega$。联立含 $(1+\lambda V_{DS})$ 的大信号平方律方程约得 $38\text{–}40\ \mathrm{nA}$。

## 评分说明

- +2：识别匹配镜像给出标称 $I_{out}=I_{REF}=100\ \mu\mathrm{A}$（指出教材「$300\ \mu\mathrm{A}$」笔误），并求得 $\Delta I_{out}$ 为 $0.035\text{–}0.06\ \mu\mathrm{A}$（约 $0.035\text{–}0.06\%$）。接受用 $\Delta V/R_{out}$ 及 $R_{out}\approx(g_{m3}+g_{mb3})r_{O3}r_{O2}$ 估算（$g_m\approx1.8\ \mathrm{mS}$、$r_O\approx100\ \mathrm{k}\Omega$，计入或略去 $g_{mb}$ 均可），也接受用含 $(1+\lambda V_{DS})$ 的平方律大信号方程得到约 $0.038\text{–}0.040\ \mu\mathrm{A}$。
- +1：正确使用共源共栅输出电阻法，但单个参数偏差不超过 2 倍；或受题干字面「$300\ \mu\mathrm{A}$」影响（例如按 $300\ \mu\mathrm{A}$ 计算 $g_m,r_O$ 或报告相对 $300\ \mu\mathrm{A}$ 的 $200\ \mu\mathrm{A}$ 标称差），而共源共栅输出电阻分析其余部分一致。
- 0：思路正确但存在更大的数值或建模错误。
- -2（断言为事实时）：按简单电流镜估算偏差，即用 $I_{REF}\lambda\Delta V$ 得到约 $10\ \mu\mathrm{A}$，或断言偏差严格为零，或给出百分之几的偏差。
