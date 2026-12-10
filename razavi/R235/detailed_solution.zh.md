# 详细步骤 - R235

**思路：** $M_2$ 只有在其漏源电压 $V_Y$ 等于 $M_1$ 的漏源电压 $V_X$ 时，才能精确地复制 $I_{REF}$。$V_b$ 的变化几乎一对一地移动 $V_Y$，因为 $M_3$ 相当于一个电流基本固定的源极跟随器（source follower），而 $V_X$ 不动。通过沟道长度调制（channel-length modulation），由此产生的 $V_{DS}$ 差异给出失配 $(1 + \lambda V_{DS2})/(1 + \lambda V_{DS1})$。

### 第 1 步 — 标称工作点

由表 2.1（`UO` $=350\ \mathrm{cm^2/V/s}$、`TOX` $=9\times10^{-9}\ \mathrm{m}$）与 $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$ 得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$、$\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$。令 $\beta=\mu_nC_{ox}(W/L)$。在偏置估算中，忽略沟道长度调制，用二极管连接的 $M_1$ 的饱和平方律 $I_{REF}=\beta(V_X-V_{TH})^2/2$。本题 $W/L=40/0.5=80$、$\beta\approx(134\ \mu\mathrm{A/V^2})(80)=10.72\ \mathrm{mA/V^2}$，所以
$$
V_X\approx V_{TH}+\sqrt{2I_{REF}/\beta}\approx0.937\ \mathrm V.
$$
题设标称点满足 $V_Y=V_X$。$M_1$ 与 $M_2$ 的尺寸、栅源电压和漏源电压均相同，因此计入沟道长度调制后也有 $I_{out}=I_{REF}$。若要精确求带调制的标称 $V_b$，还需要 $M_3$ 的直流漏源电压。

### 第 2 步 — $V_Y$ 对 $V_b$ 变化的响应

$V_X = V_{GS1}$ 只由 $I_{REF}$ 决定。$M_2$ 的栅极固定在 $V_X$，吸收几乎恒定的电流，因此 $M_3$ 相当于一个源极跟随器：$V_Y = V_b - V_{GS3}$，其中 $V_{GS3}$ 几乎不变，于是

$$\Delta V_Y \approx \Delta V_b = \pm100\ \mathrm{mV} .$$

为了检验“几乎”有多准确，令 P 点固定：$M_2$ 只是从 Y 接到地的 $r_{O2}$，$M_3$ 则是 $g_{m3}v_{gs3}$ 与 $r_{O3}$ 的并联。对 Y 点应用基尔霍夫电流定律（KCL）：

$$g_{m3}(\Delta V_b - \Delta V_Y) - \frac{\Delta V_Y}{r_{O3}} = \frac{\Delta V_Y}{r_{O2}} \quad\Longrightarrow\quad \frac{\Delta V_Y}{\Delta V_b} = \frac{g_{m3}}{g_{m3} + 1/r_{O3} + 1/r_{O2}} .$$

在该近似偏置处使用 $g_m\approx\sqrt{2\beta I_D}$ 与 $r_O\approx1/(\lambda I_D)$，得 $g_{m3}\approx2.54\ \mathrm{mS}$、$1/r_{O2}\approx1/r_{O3}\approx0.030\ \mathrm{mS}$。

$$\frac{\Delta V_Y}{\Delta V_b} = \frac{2.54}{2.54 + 0.03 + 0.03} = 0.977 ,$$

因此 $V_Y$ 约移动 98 mV；取完整的 100 mV，误差约为 2 %。

### 第 3 步 — 沟道长度调制引起的失配

饱和区模型为 $I_D=\tfrac12\beta(V_{GS}-V_{TH})^2(1+\lambda V_{DS})$。$M_1$、$M_2$ 的尺寸、阈值和栅源电压相同，取电流之比时只有漏源电压因子保留下来。由 $V_Y=V_X+\Delta V_Y$ 得
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
=\frac{\lambda\Delta V_Y}{1+\lambda V_X}.
$$
用 $\Delta V_Y\approx\pm0.100\ \mathrm V$ 得 $\pm0.91\%$。代入第 2 步的 $\Delta V_Y\approx\pm0.0977\ \mathrm V$ 得
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
\approx\frac{(0.1\ \mathrm{V^{-1}})(\pm0.0977\ \mathrm V)}
{1+(0.1\ \mathrm{V^{-1}})(0.937\ \mathrm V)}
\approx\pm0.89\%.
$$
乘以 $I_{REF}=0.3\ \mathrm{mA}$ 得 $\Delta I\approx\pm2.7\ \mu\mathrm A$。$V_b$ 偏高时取正号。

偏低时 $V_Y$ 仍约为 $0.84\ \mathrm V$，大于 $M_2$ 的过驱动电压 $V_X-V_{TH}\approx0.237\ \mathrm V$。$M_3$ 需满足 $V_P\ge V_b-V_{TH}$。以上算例将 P 固定；若 P 也变化，第 2 步的节点方程还要计入通过 $r_{O3}$ 的 $\Delta V_P/r_{O3}$。

**常见错误：** 把 100 mV 的误差当作 $M_2$ 栅源电压的变化（这会得到几十个百分点的失配）。$M_2$ 的栅极接在 $V_X$ 上；$V_b$ 只改变 $M_2$ 的漏极电压，而漏极电压只通过 $\lambda$ 起作用。

**常见错误：** 以“共源共栅管屏蔽了 $M_2$”为由，断言不存在失配。共源共栅管使 $M_2$ 免受 P 点变化的影响，但 $V_b$ 通过跟随器 $M_3$ 直接驱动节点 Y。

**常见错误：** 使用 PMOS 的 $\lambda = 0.2\ \mathrm{V^{-1}}$，或者认为 $V_Y$ 只移动几毫伏。所有器件都是 NMOS（$\lambda = 0.1\ \mathrm{V^{-1}}$），而从 $V_b$ 到 $V_Y$ 的跟随器增益约为 0.98。
