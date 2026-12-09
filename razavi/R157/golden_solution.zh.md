# 参考答案 - R157

## 参考答案

由于题目未给出漏极电压和负载电阻，按第 4.2.2 节采用理想尾电流源 $I_{SS}$ 与 $\lambda=0$ 的饱和区平方律模型。由表 2.1（$\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$，$t_{ox}=9\ \mathrm{nm}$）得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$、$\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$。令 $\Delta V=V_{in1}-V_{in2}$，$\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$，$K=4I_{SS}/\beta$。在 50 mV 时，$|\Delta V|<\sqrt{2I_{SS}/\beta}\approx386\ \mathrm{mV}$，对两只器件均导通时的饱和区大信号关系求导可得等效跨导 $G_m=\partial(I_{D1}-I_{D2})/\partial(V_{in1}-V_{in2})$：

$$
G_m=\frac{\partial}{\partial\Delta V}
\left(\frac{\beta}{2}\Delta V\sqrt{K-\Delta V^2}\right)
=\frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}}
\approx3.61\ \mathrm{mS}.
$$

平衡值为 $G_m(0)=\sqrt{\beta I_{SS}}\approx3.66\ \mathrm{mS}$，因此下降约 1.3%。

## 评分说明

- +2 分，对大信号关系求导，或在 50 mV 偏置点作等效局部小信号计算，得到 3.61 mS，误差在 $\pm2\%$ 以内。
- +1 分，给出平衡值 3.66 mS 并指出 50 mV 的失衡使其略微下降，或计算误差在 $\pm5\%$ 以内。
- 0 分，公式正确，数值结果超出上述给分范围。
- −2 分，断言差分对的 $G_m$ 等于单只器件承载全部尾电流时的 $g_m$（5.18 mS）、大幅下降（例如低于 3 mS），或随失衡增大而上升。
