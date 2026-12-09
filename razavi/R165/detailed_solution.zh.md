# 详细步骤 - R165


**模型与参数假设：** 采用第四章手算模型，尾电流源理想，输入管工作在饱和区平方律，并在输入管方程中忽略沟道长度调制。题面未给出漏端负载或偏置电位，因此表 2.1 的 \(\lambda=0.1\ \mathrm{V^{-1}}\) 不纳入本手算。由 \(U_O=350\ \mathrm{cm^2/(V\,s)}\)、\(t_{ox}=9\times10^{-9}\ \mathrm m\) 得 \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\)，从而 \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\)；手算取 \(134\ \mu\mathrm{A/V^2}\)。

### 第 1 步 — 求电流差随输入变化的关系

假设两管匹配，在饱和区工作，$\lambda=0$，尾电流源理想。定义 $\beta=\mu_nC_{ox}(W/L)$、$\Delta V=V_{in1}-V_{in2}$，以及第 $j$ 管的过驱动电压 $V_{ov,j}=V_{GSj}-V_{TH}$。两管均导通时，$I_{Dj}=\beta V_{ov,j}^2/2$。由于源极相连、阈值相等，$V_{ov,1}-V_{ov,2}=\Delta V$。尾电流源使 $I_{D1}+I_{D2}=I_{SS}$。

$$
\begin{aligned}
(V_{ov,1}+V_{ov,2})^2
&=2(V_{ov,1}^2+V_{ov,2}^2)-(V_{ov,1}-V_{ov,2})^2
=\frac{4I_{SS}}{\beta}-\Delta V^2,\\
\Delta I_D\equiv I_{D1}-I_{D2}
&=\frac{\beta}{2}(V_{ov,1}-V_{ov,2})(V_{ov,1}+V_{ov,2})
=\frac{\beta}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2}.
\end{aligned}
$$

两个过驱动电压之和为正。尾电流完全转向时，一管的过驱动电压为零，另一管的为 $|\Delta V|$，所以边界是 $|\Delta V|=\sqrt{2I_{SS}/\beta}$。上式在边界内适用，并连续延伸到边界。越过边界后，电流差由输入极性决定，固定为 $+I_{SS}$ 或 $-I_{SS}$。

### 第 2 步 — 在尾电流固定时求导

令 $K=4I_{SS}/\beta$，它在求导时保持固定。利用乘积求导法则及根式的导数 $-\Delta V/\sqrt{K-\Delta V^2}$，可得

$$
\begin{aligned}
G_m&=\frac{\partial\Delta I_D}{\partial\Delta V}
=\frac{\beta}{2}\left(\sqrt{K-\Delta V^2}-\frac{\Delta V^2}{\sqrt{K-\Delta V^2}}\right)\\
&=\frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}},
\qquad K=\frac{4I_{SS}}{\beta}.
\end{aligned}
$$

平衡时 $\Delta V=0$，因此 $G_{m0}=(\beta/2)\sqrt K=\sqrt{\beta I_{SS}}$。越过完全转向边界后，理想模型中的电流差恒定，$G_m=0$。

### 第 3 步 — 代入 50 mV 并比较

这里 $\beta=(134\ \mu\mathrm{A/V^2})(50/0.5)=13.4\ \mathrm{mA/V^2}$。完全转向的输入幅度 $\sqrt{2I_{SS}/\beta}$ 在 2 mA 和 1 mA 时分别为 0.546 V 和 0.386 V，均大于 50 mV，因此采用第 2 步的双管导通公式。取 $I_{SS}=2$ mA、$\Delta V=0.050$ V，

$$
\begin{aligned}
K&=\frac{4(2\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}\approx0.5970\ \mathrm{V^2},\\
G_m&\approx(6.7\ \mathrm{mA/V^2})\frac{0.5920\ \mathrm{V^2}}{\sqrt{0.5945\ \mathrm{V^2}}}
\approx5.14\ \mathrm{mS}.
\end{aligned}
$$

将尾电流换成 1 mA，得到 $K\approx0.2985\ \mathrm{V^2}$，代入相同公式得 $G_m\approx3.6145$ mS。两种情况下的下降百分比均用 $100(1-G_m/G_{m0})$ 计算。

| $I_{SS}$ | 50 mV 时的 $G_m$ | $G_{m0}$ | 下降幅度 |
|---|---|---|---|
| 2 mA | 5.14 mS | 5.18 mS | 0.63% |
| 1 mA | 3.61 mS | 3.66 mS | 1.26% |

50 mV 时的跨导比约为 1.42，接近平衡点的精确比值 $\sqrt{2}$。完全转向的输入幅度随 $\sqrt{I_{SS}}$ 增大，所以 2 mA 时，50 mV 占该范围的比例更小。

**常见错误：** 在 50 mV 时直接使用平衡点跨导 $G_{m0}$。应在题给的非零输入差处计算第 2 步的导数。
