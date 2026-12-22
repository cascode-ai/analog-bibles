# 详细步骤 - A159

忽略器件电容时，负载电容是电路中唯一的电容，因此响应只有一个由 $C_L$ 和输出节点电阻决定的极点。先由偏置电流求出该电阻，再求极点频率。

### 第 1 步 — 输出电阻

1:1 电流镜使 M6、M7 偏置在 100 µA，M1–M4 偏置在 50 µA（在 M1 漏极节点由基尔霍夫电流定律（KCL）得 $I_3=I_6-I_1=50\ \mu\mathrm{A}$），由此 $g_{m1}=g_{m2}=g_{m3}=g_{m4}=g_m=\sqrt{2K'_N(W/L)I_D}=\sqrt{2(110\ \mu\mathrm{A/V^2})(100)(50\ \mu\mathrm{A})}=1.05\ \mathrm{mS}$，远大于各管的沟道长度调制（channel-length modulation）电导 $g_{ds}=\lambda I_D$（2–5 µS）。输出节点连接 M2、M4 和 M7 的漏极。

求小信号输出电导时，令输入接地（$v_1=v_2=0$）并在输出端施加测试电压 $v_t$：

- **M7** 的栅极处于固定直流偏置，因此贡献 $g_{ds7}$。
- **M4** 自身贡献其沟道长度调制电导 $g_{ds4}$。
- **M2 与 M1–M3–M4 镜像通路**：由于尾节点阻抗远高于 $1/g_m$（$g_{ds5}\ll g_m$），经 $r_{o2}$ 流入尾节点的扰动电流在 M1、M2 间均分，使尾节点电压抬升 $v_s\approx(g_{ds2}/2g_m)v_t$。因此 M2 本身仅从输出吸收 $\tfrac{1}{2}g_{ds2}v_t$（直接贡献 $g_{ds2}/2$）；同时 $v_s$ 抬升使 M1 的漏极电流减小 $\tfrac{1}{2}g_{ds2}v_t$，这部分电流转向二极管接法管 M3，并经 1:1 电流镜 M3–M4 镜像至 M4，使 M4 额外从输出吸收 $g_{m4}v_{G4}\approx\tfrac{1}{2}g_{ds2}v_t$（额外贡献 $g_{ds2}/2$）。

将各项相加得（与全节点精确解 $8.99\ \mu\mathrm{S}$ 相差不到 $0.1\%$）：

$$
\begin{aligned}
g_{out}&\approx\left(\tfrac{1}{2}g_{ds2}+\tfrac{1}{2}g_{ds2}\right)+g_{ds4}+g_{ds7}=g_{ds2}+g_{ds4}+g_{ds7}\\
&=\lambda_NI_2+\lambda_NI_4+\lambda_PI_7=(0.04\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})+(0.04\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})+(0.05\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})=9\ \mu\mathrm{S},
\end{aligned}
$$

故 $R_{out}=1/g_{out}=111\ \mathrm{k\Omega}$。

### 第 2 步 — 传递函数与 −3 dB 频率

输入对与 M3–M4 电流镜向输出节点注入 $g_{m1}V_{in}$；由于没有其他电容，镜像节点的响应是瞬时的。在输出端接 $C_L=10$ pF，由 KCL 得

$$
\frac{V_o(s)}{V_{in}(s)}=\frac{g_{m1}}{g_{out}+sC_L}=\frac{g_{m1}/g_{out}}{1+s/\omega_{-3\,\mathrm{dB}}},\qquad
\omega_{-3\,\mathrm{dB}}=\frac{g_{out}}{C_L}=\frac{9\ \mu\mathrm S}{10\ \mathrm{pF}}=9.0\times10^{5}\ \mathrm{rad/s}.
$$

换算为赫兹：

$$
f_{-3\,\mathrm{dB}}=\frac{g_{out}}{2\pi C_L}=\frac{9\ \mu\mathrm S}{2\pi(10\ \mathrm{pF})}=143\ \mathrm{kHz}.
$$
