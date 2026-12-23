# 详细步骤 - G107

输入失调电压是使直流输出达到平衡值 $V_O = V_{SUP} - |V_{BE(\text{on})}|$ 所需的差模输入 $V_{OS} = V_{BE1} - V_{BE2}$（$Q_2$ 基极接地）。在该工作点四只晶体管均工作在正向放大区，且 $V_{CE3} = V_{CE4}$、$V_{CE1} = V_{CE2}$，因此厄利效应在 pnp 电流镜和 npn 差分对中均相互抵消。先求负载强加给 $Q_1$、$Q_2$ 的集电极电流之比，再把该比值与 npn 的 $I_S$ 之比一起换算成 $V_{BE1} - V_{BE2}$。共有三项贡献：pnp 失配、npn 失配，以及 pnp 电流镜的系统性基极电流损失。

### 第 1 步 — 由负载决定的电流

输出位于 $V_O = V_{SUP} - |V_{BE(\text{on})}|$ 时，$Q_3$ 与 $Q_4$ 处于正向放大区，满足 $V_{CE4} = V_{CE3}$ 且共享相同的 $V_{EB}$，因此厄利效应不起作用，由指数伏安关系得

$$
I_{C4} = I_{C3}\frac{I_{S4}}{I_{S3}} .
$$

在 $Q_1$ 的集电极（$Q_3$ 的二极管连接节点）列 KCL：$Q_1$ 提供 $Q_3$ 的集电极电流以及两个 pnp 管的基极电流（忽略 npn 基极电流，且输出端无直流负载电流）：

$$
I_{C1} = I_{C3} + \frac{I_{C3} + I_{C4}}{\beta_F} = I_{C3}\left(1 + \frac{1 + I_{S4}/I_{S3}}{\beta_F}\right) \approx I_{C3}\left(1 + \frac{2}{\beta_F}\right), \qquad I_{C2} = I_{C4}.
$$

$100\ \mu\mathrm{A}$ 尾电流决定了总偏置电流（$I_{C1} + I_{C2} = 100\ \mu\mathrm{A}$），但在集电极电流之比 $I_{C1}/I_{C2}$ 中消去。

### 第 2 步 — 失调电压

由于 $Q_1$ 与 $Q_2$ 工作在正向放大区且 $V_{CE1} = V_{CE2}$，两管的厄利因子同样相互抵消，故 $I_{C1}/I_{C2} = (I_{S1}/I_{S2})\exp[(V_{BE1} - V_{BE2})/V_T]$，由此得

$$
V_{OS} = V_{BE1} - V_{BE2} = V_T\ln\left(\frac{I_{C1}}{I_{S1}}\cdot\frac{I_{S2}}{I_{C2}}\right)
= V_T\ln\left[\frac{I_{S3}}{I_{S4}}\cdot\frac{I_{S2}}{I_{S1}}\left(1 + \frac{1 + I_{S4}/I_{S3}}{\beta_F}\right)\right]
\approx V_T\ln\left[\frac{I_{S3}}{I_{S4}}\cdot\frac{I_{S2}}{I_{S1}}\left(1 + \frac{2}{\beta_F}\right)\right].
$$

对小失配，记 $\Delta I_{SP}/I_{SP} = (I_{S3} - I_{S4})/I_{SP}$、$\Delta I_{SN}/I_{SN} = (I_{S1} - I_{S2})/I_{SN}$（$I_{SP}$、$I_{SN}$ 分别为 pnp 与 npn 的标称饱和电流），利用 $\ln(1 + x) \approx x$ 线性化得

$$
V_{OS} \approx V_T\left(\frac{\Delta I_{SP}}{I_{SP}} - \frac{\Delta I_{SN}}{I_{SN}} + \frac{2}{\beta_F}\right).
$$

前两项是随机的，符号可正可负。最后一项是系统性的：电流镜的基极电流总是使 $I_{C1}$ 大于 $I_{C2}$。

### 第 3 步 — 最坏情况

随机项取最坏情况的幅度（各 $5\%$），且符号与为正的系统项同向叠加（$\Delta I_{SP}/I_{SP} = +0.05$，$\Delta I_{SN}/I_{SN} = -0.05$）：

$$
|V_{OS}| = (26\ \mathrm{mV})\left(0.05 + 0.05 + \frac{2}{15}\right) = (26\ \mathrm{mV})(0.2333) = 6.07\ \mathrm{mV} \approx 6.1\ \mathrm{mV}.
$$

仅将 $\beta$ 项保留为精确对数 $\ln(1 + 2/15)$ 时，得 $(26\ \mathrm{mV})(0.10 + 0.1252) = 5.85\ \mathrm{mV}$。若所有项均保留精确对数，取 $I_{S4} = 0.95I_{S3}$、$I_{S2} = 1.05I_{S1}$，精确的 pnp 基极电流为 $(I_{C3} + 0.95I_{C3})/\beta_F$，则得

$$
|V_{OS}| = (26\ \mathrm{mV})\ln\frac{(1.05)(1 + 1.95/15)}{0.95} = (26\ \mathrm{mV})\ln(1.2489) = 5.78\ \mathrm{mV} \approx 5.8\ \mathrm{mV}
$$

（若相对标称值取对称的 $\pm 2.5\%$ 偏差，即 $I_{S3}/I_{S4} = I_{S2}/I_{S1} = 1.025/0.975$，所得结果同样为 $5.78\ \mathrm{mV}$）。注意即使两项随机失配都与系统项反向，$V_{OS}$ 仍为正值（线性化约 $+0.87\ \mathrm{mV}$，精确值 $+0.73\ \mathrm{mV}$）。

最坏情况失调约为 6 mV。其中一半以上（线性化约 $57\%$，精确值约 $56\%$）来自横向 pnp 晶体管（lateral pnp transistor）较低的 $\beta_F$，这正是电流镜中常加入射极跟随器缓冲（beta helper）的原因。
