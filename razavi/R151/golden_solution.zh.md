# 参考答案 - R151

## 参考答案

差分激励下，$P$ 为交流地，增益幅值为 $|A_v|=g_{m1}/(1/R_D+g_{ds1})$。增益从零开始，随输入对在线性区向饱和区过渡而上升。具体曲线取决于 $R_D$。

由表 2.1（$\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$、$t_{ox}=9\ \mathrm{nm}$）换算得 $\mu_n C_{ox}=\mu_n\varepsilon_{ox}/t_{ox}\approx134\ \mu\mathrm{A/V^2}$，故 $\beta=\mu_n C_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$。按标准 NMOS 衬底接地，平方律忽略沟道长度调制的近似给出
$$
I_D=\frac{\beta}{4}(V_b-V_{TH0})^2\approx0.302\ \mathrm{mA},\qquad
g_{m1}=\sqrt{2\beta I_D}\approx2.84\ \mathrm{mS}.
$$
其中 $I_D=I_{D1}=I_{D2}$，尾电流为 $2I_D$。计入体效应得 $V_P\approx0.318\ \mathrm{V}$、$V_{TH1}\approx0.770\ \mathrm{V}$。饱和转折点约为 $V_{in,CM}-V_{TH1}+R_DI_D\approx0.530\ \mathrm{V}+(0.302\ \mathrm{mA})R_D$。若该点落在扫描范围内，忽略沟道长度调制的近似的平台为 $g_{m1}R_D$。

计入题给的 $\lambda$ 后，有限的 $g_{ds1}$ 使同一偏置下的增益低于 $g_{m1}R_D$。偏置和 $g_{m1}$ 也随 $V_{DD}$ 变化。示例中，$R_D=2\ \mathrm{k}\Omega$ 的饱和段缓慢上升，$R_D=10\ \mathrm{k}\Omega$ 时输入对在扫描范围内始终处于线性区。

![两种示例负载下的差分增益幅值随电源电压的变化](/q/R151/solution-gain.zh.svg)

## 评分说明

- +2 分，给出零点增益、线性区起始的小增益、转折点附近的快速上升，以及能达到时的近似平台。给出 $g_mR_D\approx(2.8\ \mathrm{mS})R_D$（容差 ±5%）或含有限输出电阻的 $g_m(R_D\parallel r_o)$。忽略沟道长度调制的近似的转折点为 $V_{in,CM}-V_{TH1}+R_DI_D\approx0.53\ \mathrm{V}+(0.30\ \mathrm{mA})R_D$，尾电流约为 0.6 mA。接受一致计入非零 $\lambda$ 的解法。
- +1 分，其余正确但忽略体效应（转折点为 $0.60\ \mathrm{V}+(0.30\ \mathrm{mA})R_D$），或在转折点漏掉 $R_DI_D$ 项。
- 0 分，只给平台数值，或只给定性形状而无平台表达式。
- −2 分，断言增益持续无界增长、因进入线性区而在高电源电压下降、在 $V_{TH}$ 处出现电源导通门槛并立即饱和，或因公式错误算错尾电流或 $g_m$。
