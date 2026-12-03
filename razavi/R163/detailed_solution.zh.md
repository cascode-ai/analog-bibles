# 详细步骤 - R163

### 第 1 步 — 求平衡时的支路电流

两管匹配，输入电压相等。由于源极相连，两管的栅源电压也相等。采用 $\lambda=0$ 的饱和区平方律，两支路电流相等，其总和由理想尾电流源设定。

$$I_{D1}+I_{D2}=I_{SS},\qquad I_{D1}=I_{D2}=\frac{I_{SS}}{2}.$$

### 第 2 步 — 由支路电流求过驱动电压

定义 $V_{ov}=V_{GS}-V_{TH}$、$\beta=\mu_nC_{ox}(W/L)$。平衡时两管均导通，所以平方律方程取正根。

$$
\begin{aligned}
I_D&=\frac{\beta}{2}V_{ov}^{\,2}=\frac{I_{SS}}{2},\\
V_{ov}&=\sqrt{\frac{I_{SS}}{\beta}},\\
\beta&=(134\ \mu\mathrm{A/V^2})\left(\frac{50}{0.5}\right)
=13.4\ \mathrm{mA/V^2}.
\end{aligned}
$$

### 第 3 步 — 比较两种尾电流

$$
\begin{aligned}
V_{ov}(2\ \mathrm{mA})&=\sqrt{\frac{2\ \mathrm{mA}}{13.4\ \mathrm{mA/V^2}}}\approx0.386\ \mathrm{V},\\
V_{ov}(1\ \mathrm{mA})&=\sqrt{\frac{1\ \mathrm{mA}}{13.4\ \mathrm{mA/V^2}}}\approx0.273\ \mathrm{V}.
\end{aligned}
$$

两种情况下的支路电流分别为 1 mA 和 0.5 mA。由于 $\beta$ 固定，平衡过驱动电压之比为 $\sqrt{(2\ \mathrm{mA})/(1\ \mathrm{mA})}=\sqrt{2}$。

**常见错误：** 把 $I_D=I_{SS}=2$ mA 代入单管平方律会得到 0.546 V。平衡时每管流过一半的尾电流，过驱动电压随该电流的平方根变化。
