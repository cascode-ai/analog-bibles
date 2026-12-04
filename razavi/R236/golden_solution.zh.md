# 参考答案 - R236

在 $I_{out}\approx I_{REF}$ 附近使用饱和区线性模型时，$P$ 点变化 1 V 会使 $Y$ 点同向变化约 $11.6\ \mathrm{mV}$。

$$
\frac{\Delta V_Y}{\Delta V_P}
=\frac{1/r_{O3}}{g_{m3}+1/r_{O3}+1/r_{O2}}
\approx\frac{1}{2+g_{m3}r_{O3}}.
$$
取 $g_{m3}\approx\sqrt{2\mu_nC_{ox}(W/L)I_{REF}}=2.54\ \mathrm{mS}$，$r_{O2}\approx r_{O3}\approx1/(\lambda I_{REF})=33.3\ \mathrm{k}\Omega$。

## 评分说明

- +2：$|\Delta V_Y|$ 为 10–13 mV，近似等于 $|\Delta V_P|/(g_{m3}r_{O3})$，且 $g_m\approx2.5\ \mathrm{mS}$、$r_O\approx33\ \mathrm{k}\Omega$。
- +1：表达式正确，但有数值误差，例如得到 8–16 mV。
- 0：衰减机制正确，但 $r_O$ 或 $g_m$ 有较大倍率错误。
- -2（当作正确结论给出时）：得到 1 V、0.5 V、精确为零，或按 $(g_mr_O)^2$ 衰减（约 0.1 mV）。
