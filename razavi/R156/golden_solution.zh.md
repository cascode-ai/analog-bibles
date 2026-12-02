# 参考答案 - R156

令 $\Delta V=V_{in1}-V_{in2}$，$\Delta I=I_{D1}-I_{D2}$，$\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$。由于 $|\Delta V|=50\ \mathrm{mV}<\sqrt{2I_{SS}/\beta}\approx386\ \mathrm{mV}$，输入低于尾电流完全转向一支的阈值，适用两只器件均导通的饱和区解。

$$
\begin{aligned}
\Delta I &= \frac{\beta}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2}
           \approx 0.182\ \mathrm{mA},\\
I_{D1}&=\frac{I_{SS}+\Delta I}{2}\approx 0.591\ \mathrm{mA},\\
I_{D2}&=\frac{I_{SS}-\Delta I}{2}\approx 0.409\ \mathrm{mA}.
\end{aligned}
$$

## 评分说明

- +2 分，使用平方律大信号关系或等效精确解，两个电流分别在 0.59 mA 和 0.41 mA 的 $\pm2\%$ 以内。
- +1 分，将小信号估计值（0.592 mA 和 0.408 mA）作为答案，或计算误差在 $\pm5\%$ 以内。
- 0 分，方法正确，数值结果超出上述给分范围。
- −2 分，断言 50 mV 会使尾电流全部转向一支、用 $\Delta I=\beta\Delta V^2$ 等错误关系给出电流分配，或给出的电流之和偏离 1 mA。
