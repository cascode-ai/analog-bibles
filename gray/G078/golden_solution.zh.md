# 参考答案 - G078

采用题给小信号模型，两管的 $g_m$ 均为 $1\ \mathrm{mA/V}$，输出电阻均为无穷大，忽略体效应。电源为交流地，因此 $v_{o1}=-R_1i_{d1}$、$v_{o2}=-R_2i_{d2}$。平均负载为 $\bar R=(R_1+R_2)/2=10\ \mathrm{k\Omega}$，负载之差为 $\Delta R=R_1-R_2=0.2\ \mathrm{k\Omega}$。各增益的单位均为 V/V。

### 差模输入

两栅极电压分别为 $\pm v_{id}/2$，尾节点为交流虚地。半边电路的漏极电流满足 $i_{d1}=-i_{d2}=g_mv_{id}/2$。分别取两漏极电压之差与平均值，得到

$$
\begin{aligned}
A_{dm}&=\frac{v_{o1}-v_{o2}}{v_{id}}=-g_m\bar R=-10,\\
A_{dm-cm}&=\frac{(v_{o1}+v_{o2})/2}{v_{id}}=-\frac{g_m\Delta R}{4}=-0.05.
\end{aligned}
$$

### 共模输入

两路相等的电流在 $r_{\text{tail}}$ 中相加，所以每个半边电路的源极电阻为 $2r_{\text{tail}}$。漏极电流为 $i_{d1}=i_{d2}=g_mv_{ic}/(1+2g_mr_{\text{tail}})$，其中 $1+2g_mr_{\text{tail}}=1+2(1\ \mathrm{mA/V})(1\ \mathrm{M\Omega})=2001$。

$$
\begin{aligned}
A_{cm}&=\frac{(v_{o1}+v_{o2})/2}{v_{ic}}=-\frac{g_m\bar R}{1+2g_mr_{\text{tail}}}=-\frac{10}{2001}\approx-5.0\times10^{-3},\\
A_{cm-dm}&=\frac{v_{o1}-v_{o2}}{v_{ic}}=-\frac{g_m\Delta R}{1+2g_mr_{\text{tail}}}=-\frac{0.2}{2001}\approx-1.0\times10^{-4}.
\end{aligned}
$$

## 评分说明

四个增益等权。

- +2 分。按 $A_{dm}$、$A_{cm}$、$A_{cm-dm}$、$A_{dm-cm}$ 的顺序，四个幅值分别在 $10$、$0.0050$、$1.0\times10^{-4}$、$0.05$ 的 ±3% 以内，且按题设定义，符号均为负。
- +1 分。幅值正确，但有一个交叉增益的符号错误，或有一处失误。
- 0 分。$A_{dm}$ 和 $A_{cm}$ 正确，交叉增益错误或缺失。
- −2 分。明确断言以下任一结果。任一个交叉增益为零，$A_{dm-cm}$ 带有因子 $1/(1+2g_mr_{\text{tail}})$（所得幅值约为 $2.5\times10^{-5}$），$A_{dm}=-g_m\bar R/2$，或 $A_{cm}$ 漏掉 $2r_{\text{tail}}$ 的源极负反馈。
