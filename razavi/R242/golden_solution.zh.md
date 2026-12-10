# 参考答案 - R242

计入体效应，采用常用小信号近似得到 $\mathrm{CMRR}\approx2.30\times10^3$（67.2 dB）。在同一偏置下保留全部输出电导，得到 $2.36\times10^3$（67.4 dB）。

$$A_{DM}\simeq g_{m1}(r_{O2}\|r_{O4}),\qquad
A_{CM}\simeq-\frac{g_{m1}/g_{m3}}{1+2(g_{m1}+g_{mb1})r_{O5}},\qquad
\mathrm{CMRR}=\left|\frac{A_{DM}}{A_{CM}}\right|.$$

在 $I_D=I_{D5}/2$ 处，饱和区估算式 $g_m\simeq\sqrt{2\mu C_{ox}(W/L)I_D}$ 和 $r_O\simeq1/(\lambda I_D)$ 给出 $g_{m1}=2.59\ \mathrm{mS}$、$g_{m3}=1.39\ \mathrm{mS}$ 和 $r_{O2}\|r_{O4}=13.3\ \mathrm{k}\Omega$。尾管按全部 $I_{D5}$ 计算，得 $r_{O5}=20\ \mathrm{k}\Omega$。$V_P\approx0.50\ \mathrm{V}$ 时，体效应系数 $\gamma/(2\sqrt{2|\phi_F|+V_P})\approx0.19$。

## 评分说明

- +2：增益比的结构正确，CMRR 在对应模型结果的 ±15% 内。按常用偏置估算，不计体效应约为 $1.9\times10^3$（65–66 dB），计入体效应约为 $2.3\times10^3$（67 dB）。若采用表 2.1 的 $|V_{THp}|=0.8\ \mathrm{V}$ 与直流沟道长度调制因子更新 $g_m$ 而仍用 $r_O\simeq1/(\lambda I_D)$，两种情况分别约为 $2.3\times10^3$ 和 $2.8\times10^3$（68.8 dB）。同时更新输出电导时，接受等价的方程和与所采用模型一致的结果。
- +1：表达式正确，数值误差在 ±40% 内，或只给出正确的 dB 值而未推导 $A_{CM}$。
- 0：差模增益正确，但共模增益偏差很大，例如在中间计算中误用单支路电流求尾管电阻，或将 $1+2g_mR_{SS}$ 写成 $g_mR_{SS}/2$。
- -2（若作为确定结论给出）：以对称为由断言 CMRR 无穷大，认为 $A_{CM}$ 为零，或用 PMOS 的 $\lambda$ 或单支路电流计算尾管电阻。
