# 详细步骤 - R227

**思路：** 用标称电流求出过驱动电压。分压器固定栅压，因此阈值变化会直接改变饱和区电流公式中的过驱动电压。

### 第 1 步 — 标称过驱动电压

空载分压器给出 $V_{GS}=V_{DD}R_2/(R_1+R_2)$。用 $V_{ov,0}$ 和 $I_{out,0}$ 分别表示标称过驱动电压和电流。$\lambda=0$ 时，饱和区模型为 $I_{out}=\tfrac12\mu_n C_{ox}(W/L)(V_{GS}-V_{TH})^2$。在标称工作点取正根，得到

$$V_{ov,0}=\sqrt{\frac{2I_{out,0}}{\mu_n C_{ox}(W/L)}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(100)}}
\approx0.27318\ \mathrm{V}.$$

因此 $V_{GS}=0.7\ \mathrm{V}+V_{ov,0}\approx0.97318\ \mathrm{V}$，它在 $V_{TH}$ 变化时保持不变。

### 第 2 步 — 计算有限变化量

令 $\Delta V_{TH}$ 为新阈值减去标称阈值。新过驱动电压为 $V_{ov,0}-\Delta V_{TH}$。以新电流除以标称电流，可消去平方律中相同的系数，得到

$$\frac{I_{out}}{I_{out,0}}=\left(1-\frac{\Delta V_{TH}}{V_{ov,0}}\right)^2,\qquad
\Delta I_{out}=I_{out}-I_{out,0}.$$

阈值升高时，$I_{out}=(0.5\ \mathrm{mA})[1-(50\ \mathrm{mV})/(273.18\ \mathrm{mV})]^2\approx0.334\ \mathrm{mA}$。代入负的阈值变化量可用同式求出另一种情况。

| 阈值变化 | 新过驱动电压 | 新电流 | 相对标称点的变化 |
| --- | --- | --- | --- |
| $+50\ \mathrm{mV}$ | $0.22318\ \mathrm{V}$ | $0.334\ \mathrm{mA}$ | $-0.166\ \mathrm{mA}$（$-33.3\%$） |
| $-50\ \mathrm{mV}$ | $0.32318\ \mathrm{V}$ | $0.700\ \mathrm{mA}$ | $+0.200\ \mathrm{mA}$（$+40.0\%$） |

两个过驱动电压均为正。两种情况下，饱和区公式都要求 $V_{DS}$ 至少等于对应的新过驱动电压。

### 第 3 步 — 线性估算与变化的不对称性

展开平方项可得
$$\Delta I_{out}=-g_m\Delta V_{TH}+\tfrac12\mu_n C_{ox}(W/L)(\Delta V_{TH})^2,\qquad
g_m=\mu_n C_{ox}(W/L)V_{ov,0}\approx3.66\ \mathrm{mS}.$$

只取第一项时，电流变化约为 $-0.183\ \mathrm{mA}$ 或 $+0.183\ \mathrm{mA}$（幅值均约为 37%）。无论阈值向哪个方向变化，第二项都增加约 $0.017\ \mathrm{mA}$，因此电流升幅大于降幅。
