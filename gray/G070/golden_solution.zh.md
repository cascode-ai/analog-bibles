# 参考答案 - G070

### 直流偏置

两个 NPN 的发射极各经一个 $R_E$ 接至公共尾节点 $V_X$。理想尾电流源和 $R_{\text{TAIL}}$ 均从该节点接至 $-V_{EE}$。基极为 0 V 时，采用正向放大区模型：

$$
\begin{aligned}
V_{BE}&\simeq V_T\ln(I_C/I_S), & I_C&=\frac{\beta_F}{\beta_F+1}I_E,\\
V_X&=-V_{BE}-I_ER_E, & 2I_E&=I_{\text{TAIL}}+\frac{V_X+V_{EE}}{R_{\text{TAIL}}}.
\end{aligned}
$$

当 $V_X\simeq-0.598\,\mathrm{V}$ 时，流过尾电阻并流向 $-V_{EE}$ 的电流为 $0.440\,\mu\mathrm{A}$。每管 $I_E\simeq10.220\,\mu\mathrm{A}$，$I_C\simeq10.169\,\mu\mathrm{A}$。集电极电压 $V_{CC}-I_CR_C\simeq3.98\,\mathrm{V}$ 高于基极电压，符合正向放大区条件。

### 差模与共模

按题意忽略 $r_b$、$r_o$ 和 $r_\mu$，有 $g_m=I_C/V_T\simeq0.3911\,\mathrm{mS}$，$r_\pi=\beta_0/g_m\simeq511.3\,\mathrm{k\Omega}$。设半边电路的发射极至交流地的等效电阻为 $R_{E,\mathrm{tot}}$，则 $i_e=(g_m+1/r_\pi)v_{be}$，$v_o=-g_mR_Cv_{be}$。由此得到

$$
\frac{v_o}{v_i}=-\frac{g_mR_C}{1+g_mR_{E,\mathrm{tot}}(1+1/\beta_0)},\qquad
\frac{v_i}{i_b}=r_\pi+(\beta_0+1)R_{E,\mathrm{tot}}.
$$

差模下尾节点为交流地，因此 $R_{E,\mathrm{tot}}=R_E$。两端输出等幅反相，且 $v_{i1}=v_{id}/2$。输入电阻定义中的 $i_b$ 取第一个基极的电流。

$$
A_{dm}\simeq-\frac{39.11}{2.572}=-15.2\,\mathrm{V/V},\qquad
R_{id}=2[r_\pi+(\beta_0+1)R_E]\simeq2.63\,\mathrm{M\Omega}.
$$

共模下流过 $R_{\text{TAIL}}$ 的信号电流是单管发射极信号电流的两倍。每半边对应 $R_{E,\mathrm{tot}}=R_E+2R_{\text{TAIL}}=20.004\,\mathrm{M\Omega}$。两端输出相同，每个基极的输入均为 $v_{ic}$。

$$
\begin{aligned}
A_{cm}&\simeq-\frac{39.11}{7.864\times10^3}=-4.97\times10^{-3}\,\mathrm{V/V},\\
R_{ic}&=r_\pi+(\beta_0+1)(R_E+2R_{\text{TAIL}})\simeq4.02\,\mathrm{G\Omega}.
\end{aligned}
$$

### 共模抑制比

$$
\mathrm{CMRR}=\left|\frac{A_{dm}}{A_{cm}}\right|
\simeq\frac{7.864\times10^3}{2.572}
\simeq3.06\times10^3,\qquad
20\log_{10}(\mathrm{CMRR})\simeq69.7\,\mathrm{dB}.
$$

## 评分说明

五项所求结果权重相同。小信号计算中取 $I_C\simeq10\,\mu\mathrm{A}$ 时，结果变化小于 2%，可接受。若明确给出的是增益幅值，可省略增益的符号。

- +2 分：五项结果均在 ±5% 以内。核对值为 $A_{dm}\simeq-15.2\,\mathrm{V/V}$（约 −15.9 至 −14.5）、$A_{cm}\simeq-0.0050\,\mathrm{V/V}$、$R_{id}\simeq2.6\,\mathrm{M\Omega}$、$R_{ic}\simeq4.0\,\mathrm{G\Omega}$ 和 $\mathrm{CMRR}\simeq3000$（约 2900–3200，或 69–70 dB）。
- +1 分：因疏漏导致一项结果错误，或两个增益均正确但误用无发射极负反馈时的共模抑制比公式 $1+2g_mR_{\text{TAIL}}\simeq7900$。
- 0 分：约一半结果正确。
- −2 分：将下列错误作为结论给出，包括忽略 $R_E$ 得到 $A_{dm}\simeq-39\,\mathrm{V/V}$、漏掉 $R_E$ 得到 $R_{id}=2r_\pi$、把 $R_E$ 放在公共尾支路以致它只影响共模，或所得 $R_{ic}$ 相差若干数量级。
