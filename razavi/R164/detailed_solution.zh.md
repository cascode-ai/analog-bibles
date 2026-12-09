# 详细步骤 - R164


**模型与参数假设：** 采用第四章手算模型，尾电流源理想，输入管工作在饱和区平方律，并在输入管方程中忽略沟道长度调制。题面未给出漏端负载或偏置电位，因此表 2.1 的 \(\lambda=0.1\ \mathrm{V^{-1}}\) 不纳入本手算。由 \(U_O=350\ \mathrm{cm^2/(V\,s)}\)、\(t_{ox}=9\times10^{-9}\ \mathrm m\) 得 \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\)，从而 \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\)；手算取 \(134\ \mu\mathrm{A/V^2}\)。

### 第 1 步 — 推导带符号的电流差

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

### 第 2 步 — 求两支路电流

把电流之和与电流之差相加或相减，可得

$$I_{D1}=\frac{I_{SS}+\Delta I_D}{2},\qquad I_{D2}=\frac{I_{SS}-\Delta I_D}{2}.$$

由 $\beta=(134\ \mu\mathrm{A/V^2})(50/0.5)=13.4\ \mathrm{mA/V^2}$ 得到完全转向的输入幅度 $\sqrt{2I_{SS}/\beta}$，在 2 mA 和 1 mA 时分别为 0.546 V 和 0.386 V。50 mV 的输入差低于这两个边界，所以两种情况都适用双管导通公式。代入 2 mA 可得

$$
\begin{aligned}
\Delta I_D
&=\frac{13.4\ \mathrm{mA/V^2}}{2}(0.050\ \mathrm{V})
\sqrt{\frac{4(2.000\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}-(0.050\ \mathrm{V})^2}\\
&\approx0.2583\ \mathrm{mA},\\
I_{D1}&\approx(2.000+0.2583)\ \mathrm{mA}/2=1.1292\ \mathrm{mA},\\
I_{D2}&\approx(2.000-0.2583)\ \mathrm{mA}/2=0.8708\ \mathrm{mA}.
\end{aligned}
$$

两支路电流均为正，总和为 2 mA，且输入电压较高的一管电流较大。

### 第 3 步 — 与 1 mA 时的分配比较

将 $I_{SS}=1$ mA 代入相同公式，得 $\Delta I_D\approx0.1823$ mA。两种情况下的电流分配和相对差值如下。

| $I_{SS}$ | $I_{D1}$ | $I_{D2}$ | $\Delta I_D$ | $\Delta I_D/I_{SS}$ |
|---|---|---|---|---|
| 2 mA | 1.129 mA | 0.871 mA | 0.258 mA | 12.9% |
| 1 mA | 0.591 mA | 0.409 mA | 0.182 mA | 18.2% |

在平衡点附近，第 1 步中的根式趋于 $\sqrt{4I_{SS}/\beta}$，所以 $\Delta I_D\approx G_{m0}\Delta V$，其中 $G_{m0}=\sqrt{\beta I_{SS}}$。因此尾电流加倍时，绝对电流差约变为原来的 $\sqrt{2}$ 倍。总电流比电流差增加得更快，所以相对差值下降。

**常见错误：** 在 1 mA 的两个支路上加相同的电流，虽然可能满足 2 mA 的总和，但电流差保持原值。电流分配还要满足输入电压差与两管平方律的关系。
