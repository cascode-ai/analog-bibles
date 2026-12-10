# 详细步骤 - R234

**思路：** $V_X$ 是二极管连接（diode-connected）的 $M_1$ 的 $V_{GS}$，由 $I_{REF}$ 决定。若 $V_Y = V_X$，则 $M_2$ 的 $V_{GS}$ 和 $V_{DS}$ 都与 $M_1$ 相同，从而精确地复制 $I_{REF}$，因此（尺寸相同的）$M_3$ 需要与 $M_1$ 相同的 $V_{GS}$。再从 $V_b$ 到地列基尔霍夫电压定律（KVL）方程，即可求出 $V_b$。

### 第 1 步 — 由基准器件求 $V_X$

由表 2.1（`UO = 350 cm^2/V/s`，`TOX = 9e-9 m`）及 $\varepsilon_{ox}=3.9\varepsilon_0$，得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$，从而 $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$。由于 $V_P$ 未给定且随上方电路变化，主解先一阶忽略沟道长度调制（取 $\lambda=0$），并在第 4 步核对表 2.1 中 $\lambda=0.1\ \mathrm{V^{-1}}$ 的敏感度。三个器件的 $W/L = 40/0.5 = 80$；由于 $\gamma = 0$，$V_{TH} = 0.7$ V，即使对源极高于地电位的 $M_3$ 也是如此。$M_1$ 为二极管连接且处于饱和，因此

$$I_{REF} = \frac12\mu_nC_{ox}\frac{W}{L}\left(V_{GS1} - V_{TH}\right)^2, \qquad \mu_nC_{ox}\frac{W}{L} = (134\ \mu\mathrm{A/V^2})(80) = 10.72\ \mathrm{mA/V^2} ,$$

$$V_{ov} = \sqrt{\frac{2I_{REF}}{\mu_nC_{ox}W/L}} = \sqrt{\frac{2(0.3\ \mathrm{mA})}{10.72\ \mathrm{mA/V^2}}} = \sqrt{0.05597\ \mathrm{V^2}} = 0.237\ \mathrm{V} ,$$

$$V_X = V_{GS1} = V_{TH} + V_{ov} = 0.7 + 0.237 = 0.937\ \mathrm{V} .$$

### 第 2 步 — $V_Y = V_X$ 对 $M_2$ 和 $M_3$ 意味着什么

$M_2$ 的 $V_{GS2} = V_{GS1}$，而由 $V_Y = V_X$ 又有 $V_{DS2} = V_{DS1}$。它的尺寸、$V_{GS}$ 和 $V_{DS}$ 都与 $M_1$ 相同，因此

$$I_{D2} = I_{REF} = 0.3\ \mathrm{mA}$$

（即使存在沟道长度调制，这也是精确的复制）。$M_3$ 与 $M_2$ 串联，因此 $I_{D3} = 0.3$ mA；它的尺寸、电流和阈值电压（threshold voltage）都与 $M_1$ 相同，因此

$$V_{GS3} = V_{GS1} = 0.937\ \mathrm{V} .$$

### 第 3 步 — 用 KVL 求 $V_b$

$$V_b = V_{GS3} + V_Y = V_{GS1} + V_{GS1} = 2V_{GS1} \approx 1.873\ \mathrm{V} .$$

$V_b$ 等于两个流过 $I_{REF}$ 的二极管连接器件串联后两端的电压，实际中也常用这种方法来产生它。

### 第 4 步 — 核对饱和条件

$M_2$ 的 $V_{DS2}=V_Y\approx0.937\ \mathrm V$，大于 $V_{ov}\approx0.237\ \mathrm V$。第 2 步使用了 $M_3$ 的饱和区平方律，因此还需要
$$
V_P-V_Y\ge V_{ov},\qquad
V_P\ge V_b-V_{TH}\approx1.173\ \mathrm V.
$$
上方电路的余量须满足此条件，$V_b\approx1.873\ \mathrm V$ 才是一阶（$\lambda=0$）饱和共源共栅工作下使 $V_X=V_Y$ 的偏置。

若计入表 2.1 的 $\lambda=0.1\ \mathrm{V^{-1}}$，由 $I_{REF}=\frac12\mu_n C_{ox}(W/L)(V_X-V_{TH})^2(1+\lambda V_X)$ 解得 $V_X\approx0.926\ \mathrm V$。令 $V_Y=V_X$ 仍可精确消除 $M_1,M_2$ 的镜像误差（$I_{D2}=I_{D3}=I_{REF}$），而 $V_{GS3}$ 弱依赖于 $V_P$：当 $V_P=1.2$–$3.0\ \mathrm V$ 时，$V_{GS3}\approx0.933$–$0.915\ \mathrm V$，对应 $V_b=V_X+V_{GS3}\approx1.860$–$1.842\ \mathrm V$（较 $1.873\ \mathrm V$ 偏低约 $1\%$）。

**常见错误：** 按最大摆幅设定偏置，例如取 $V_b=V_{GS}+V_{ov}$。此时 $V_Y=V_{ov}$。本题指定 $V_Y=V_X=V_{GS1}$，应采用第 3 步的偏置式。

**常见错误：** 用 $W/L = 40$ 或 $100$，而不是 $40/0.5 = 80$（$\mu_nC_{ox}W/L = 10.72\ \mathrm{mA/V^2}$）。

**常见错误：** 因为 $M_3$ 的源极高于地电位，就给 $V_{TH3}$ 加上体效应（body effect）引起的增量。由于 $\gamma = 0$，$V_{GS3} = V_{GS1}$ 精确成立。
