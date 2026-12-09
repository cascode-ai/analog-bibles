# 参考答案 - R213

## 参考答案

$$A_v=-g_{m1}(r_{O1}\parallel r_{O3})\approx-24.4\ \mathrm{V/V}.$$

按左减右定义输出符号，并假定 $V_b$ 与输入偏置使 $M_1$–$M_4$ 均工作于饱和区。取 $I_D=I_{SS}/2$、$k_n=\mu_n C_{ox}(W/L)$，有

$$
g_{m1}=\sqrt{2k_nI_D}\approx3.66\ \mathrm{mS},\qquad
r_{O1}\approx20\ \mathrm{k}\Omega,\quad r_{O3}\approx10\ \mathrm{k}\Omega.
$$

各 $r_O$ 用 $1/(\lambda |I_D|)$ 估算。PMOS 负载的栅极和源极均为交流地。

## 评分说明

- +2：增益幅值为 24.4（容差 ±5%）。考虑 $1+\lambda V_{DS}$ 带来的小差异可以接受。
- +1：一个输出电阻有误，但结果在 ±25% 内。
- 0：公式正确，但算术误差很大。
- -2（断言为事实时）：用二极管负载增益 $g_{m1}/g_{m3}$、用全部 1 mA 求 $r_O$，或把单端的一半增益当作差模增益。
