# 参考答案 - R239

## 参考答案

取 $v_{in}=v_{G1}-v_{G2}$，且 $I_D\approx I_1=I_{SS}/2=0.25$ mA。采用匹配输入对的小信号模型，得到

$$
A_v=\frac{g_{m1}}{2}\left[(2r_{O2})\|r_{O4}\right]
\approx (1.294\ \mathrm{mS})(16.0\ \mathrm{k}\Omega)=+20.7\ \mathrm{V/V}.
$$

理想偏置电流源使 PMOS 栅极处于交流地。短路跨导为 $g_{m1}/2$，NMOS 输出通路的电阻为 $2r_{O2}$。用 $g_m\approx\sqrt{2\mu_n C_{ox}(W/L) I_D}$ 和 $r_O\approx1/(\lambda I_D)$ 得 $g_{m1}\approx2.59$ mS、$r_{O2}\approx40$ kΩ、$r_{O4}\approx20$ kΩ。

## 评分说明

- +2：$|A_v|$ 为 19.5–22，表达式为 $(g_{m1}/2)[(2r_{O2})\|r_{O4}]$ 或给出等价推导。增益符号约定不扣分。
- +1：表达式正确但数值有误，或说明将 $R_{out}$ 近似为 $r_{O4}$ 并得到 25.9。
- 0：正确得到 $G_m=g_m/2$，但无说明地将 $R_{out}$ 取为 $r_{O2}\|r_{O4}$，得到约 17。
- -2（断言为事实时）：套用五管 OTA 的 $g_{m1}(r_{O2}\|r_{O4})\approx34.5$，误认为电流镜复制 $M_1$ 的信号电流，或给出 $g_{m1}r_{O2}\approx104$，或调换 NMOS 和 PMOS 的 $\lambda$。
