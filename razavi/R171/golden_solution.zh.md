# 参考答案 - R171

## 参考答案

CMRR 约为 $2.03\times10^4$（86.1 dB）。取 $I_D\approx I_{SS}/2$，饱和区平方律给出 $g_m=\sqrt{2\beta I_D}=3.66$ mS，其中 $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$。

两管的栅极和源极电压各自相等，因此 $|\Delta g_m|=\beta|\Delta V_{TH}|=13.4\ \mu\mathrm{S}$。尾电流源的输出电阻为 $R_{SS}\approx1/(\lambda I_{SS})=10$ kΩ。

$$\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}\approx
\frac{g_m}{|\Delta g_m|}(1+2g_mR_{SS}).$$

两种增益中的相同负载因子 $R_D$ 在相除时抵消。

## 评分说明

- +2：得到 19,000–21,500（85.6–86.6 dB），并使用正确表达式。
- +1：有一处错误（结果在 ±25% 内）。
- 0：公式正确，但数值误差很大。
- -2（断言为事实时）：认为 CMRR 仅等于 $g_m/|\Delta g_m|$（273），用对称差分对的共模增益求比值，或用错误关系求 $\Delta g_m$。
