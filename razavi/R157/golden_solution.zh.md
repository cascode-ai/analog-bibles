# 参考答案 - R157

令 $\Delta V=V_{in1}-V_{in2}$，$\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$，$K=4I_{SS}/\beta$。在 50 mV 时，$|\Delta V|<\sqrt{2I_{SS}/\beta}\approx386\ \mathrm{mV}$，可对两只器件均导通时的饱和区大信号关系求导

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
