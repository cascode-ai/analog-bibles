# 详细步骤 - G094

首先在固定 $R = 10\ \mathrm{k\Omega}$ 的条件下推导该 MOS 峰值电流源的弱反型传输特性 $I_{OUT}(I_{IN})$。由于 $I_{OUT}(I_{IN})$ 从零开始先上升、达到峰值后再指数衰减，凡低于峰值的目标输出电流都对应两个不同的输入电流。先求解所得超越方程得到两个根，再在两个工作点下分别对两只晶体管应用弱反型边界条件 $V_{GS} - V_t < 0$（即 $W/L > I_D/I_t$）。

### 第 1 步 — 传输特性与峰值输出电流

由于 MOSFET 栅极电流为零（$I_{G1} = I_{G2} = 0$），输入电流 $I_{IN}$ 全部流经电阻 $R$ 并进入 $M_1$ 漏极，即 $I_{D1} = I_{IN}$。两管源极均接地，$M_1$ 栅极接在 $R$ 的上端，$M_1$ 漏极（同时也是 $M_2$ 栅极）接在 $R$ 的下端，由 KVL 可得

$$
V_{GS2} = V_{GS1} - I_{IN}R .
$$

两个晶体管相同且工作在弱反型区（$V_{DS} > 3V_T$），满足 $I_D = (W/L)\,I_t\exp[(V_{GS} - V_t)/(nV_T)]$。将 $I_{OUT}/I_{IN} = I_{D2}/I_{D1}$ 相除，系数 $(W/L)\,I_t$ 与 $V_t$ 消去：

$$
\frac{I_{OUT}}{I_{IN}} = \exp\!\left(\frac{V_{GS2} - V_{GS1}}{nV_T}\right) = \exp\!\left(-\frac{I_{IN}R}{nV_T}\right).
$$

定义特征电流 $I_0 = nV_T/R$，即得

$$
I_{OUT} = I_{IN}\exp\!\left(-\frac{I_{IN}}{I_0}\right), \qquad I_0 = \frac{nV_T}{R} = \frac{(1.5)(26\ \mathrm{mV})}{10\ \mathrm{k\Omega}} = \frac{39\ \mathrm{mV}}{10\ \mathrm{k\Omega}} = 3.9\ \mu\mathrm{A}.
$$

对 $I_{IN}$ 求导并令其为零：

$$
\frac{dI_{OUT}}{dI_{IN}} = \left(1 - \frac{I_{IN}}{I_0}\right)\exp\!\left(-\frac{I_{IN}}{I_0}\right) = 0 \implies I_{IN} = I_0 = 3.9\ \mu\mathrm{A},
$$

此时峰值输出电流为 $I_{OUT,\max} = I_0/e = 3.9\ \mu\mathrm{A}/e \approx 1.435\ \mu\mathrm{A} \approx 1.43\ \mu\mathrm{A}$。由于目标电流 $I_{OUT} = 0.1\ \mu\mathrm{A} < I_{OUT,\max}$，峰值两侧（上升段 $I_{IN} < I_0$ 与下降段 $I_{IN} > I_0$）各存在一个解。

![峰值电流源的传输曲线：R = 10 kΩ 时输出电流随输入电流的变化，峰值为 1.43 µA，与 0.1 µA 目标线交于 0.103 µA 和 20.8 µA](/q/G094/solution-curves.zh.svg)

### 第 2 步 — 低电流解（上升段）

在上升段 $I_{IN} \ll I_0$，指数因子接近 $1$，改写为不动点迭代 $I_{IN} = I_{OUT}\exp(I_{IN}/I_0)$ 可快速收敛。取初值 $I_{IN}^{(0)} = 0.1\ \mu\mathrm{A}$：

$$
\begin{aligned}
I_{IN}^{(1)} &= (0.1\ \mu\mathrm{A})\exp\!\left(\frac{0.1\ \mu\mathrm{A}}{3.9\ \mu\mathrm{A}}\right) = 0.10260\ \mu\mathrm{A}, \\
I_{IN}^{(2)} &= (0.1\ \mu\mathrm{A})\exp\!\left(\frac{0.10260\ \mu\mathrm{A}}{3.9\ \mu\mathrm{A}}\right) = 0.10267\ \mu\mathrm{A}.
\end{aligned}
$$

继续迭代稳定在 $I_{IN} \approx 0.1027\ \mu\mathrm{A} \approx 0.103\ \mu\mathrm{A}$。此时电阻上的压降仅 $I_{IN}R \approx 1.03\ \mathrm{mV}$（约 $0.0263\,nV_T$），电路几乎是一个 $1{:}1$ 电流镜。

### 第 3 步 — 高电流解（下降段）

在下降段（$I_{IN} > I_0$），两边取自然对数构造压缩迭代：

$$
I_{IN} = I_0\ln\!\left(\frac{I_{IN}}{I_{OUT}}\right) = (3.9\ \mu\mathrm{A})\ln\!\left(\frac{I_{IN}}{0.1\ \mu\mathrm{A}}\right).
$$

取初值 $I_{IN}^{(0)} = 20\ \mu\mathrm{A}$：

$$
\begin{aligned}
I_{IN}^{(1)} &= (3.9\ \mu\mathrm{A})\ln(200) = 20.663\ \mu\mathrm{A}, \\
I_{IN}^{(2)} &= (3.9\ \mu\mathrm{A})\ln(206.63) = 20.791\ \mu\mathrm{A}, \\
I_{IN}^{(3)} &= (3.9\ \mu\mathrm{A})\ln(207.91) = 20.815\ \mu\mathrm{A}, \\
I_{IN}^{(4)} &= (3.9\ \mu\mathrm{A})\ln(208.15) = 20.819\ \mu\mathrm{A},
\end{aligned}
$$

最终收敛至 $I_{IN} \approx 20.82\ \mu\mathrm{A} \approx 20.8\ \mu\mathrm{A}$（验算：$(3.9\ \mu\mathrm{A})\ln(20.82/0.1) = (3.9\ \mu\mathrm{A})(5.3385) = 20.82\ \mu\mathrm{A}$）。此时电阻压降为 $I_{IN}R \approx 208.2\ \mathrm{mV} \approx 208\ \mathrm{mV}$，即 $5.34\,nV_T$，将电流缩小 $208.2$ 倍（约 $208$ 倍）。工程上用来产生微弱输出电流（$I_{OUT} \ll I_{IN}$）的正是这一支。

### 第 4 步 — 各解对应的最小 $W/L$ 与工作区校验

由弱反型电流公式反解栅源电压：

$$
V_{GS} - V_t = nV_T\ln\!\left(\frac{I_D}{(W/L)\,I_t}\right) < 0 \iff \frac{I_D}{(W/L)\,I_t} < 1 \iff \frac{W}{L} > \frac{I_D}{I_t}.
$$

由于两只晶体管相同且两支均满足 $I_{D1} = I_{IN} > I_{OUT} = I_{D2}$，$M_1$ 具有更大的栅源电压，因此由 $M_1$ 决定整对晶体管的最小 $W/L$（两种情况下流过 $0.1\ \mu\mathrm{A}$ 的 $M_2$ 均只需 $W/L > 1$）：

| 解 | $I_{IN}$ | 精确下限 $W/L > I_{IN}/I_t$ | 舍入后 $W/L$ 下限 |
|---|---:|---:|---:|
| 低电流解（上升段） | $0.1027\ \mu\mathrm{A}$（$\approx 0.103\ \mu\mathrm{A}$） | $> 1.027$ | $> 1.03$ |
| 高电流解（下降段） | $20.82\ \mu\mathrm{A}$（$\approx 20.8\ \mu\mathrm{A}$） | $> 208.2$ | $> 208$ |

补充校验 $V_{DS} > 3V_T = 78\ \mathrm{mV}$ 条件：$M_1$ 漏极接 $M_2$ 栅极，故 $V_{DS1} = V_{GS2} = V_{GS1} - I_{IN}R$。在弱反型边界（$V_{GS1} \to V_t^-$）处，低电流解对应 $V_{DS1} \to V_t - 1.03\ \mathrm{mV}$，高电流解对应 $V_{DS1} \to V_t - 208\ \mathrm{mV}$；对常规 CMOS 阈值电压（$V_t > 0.29\ \mathrm{V}$）均能满足 $V_{DS1} > 78\ \mathrm{mV}$（同时 $M_2$ 需要输出端满足 $V_{DS2} > 78\ \mathrm{mV}$）。

综上：$I_{IN} \approx 0.103\ \mu\mathrm{A}$（$0.1027\ \mu\mathrm{A}$）对应 $W/L > 1.03$（$1.027$）；或 $I_{IN} \approx 20.8\ \mu\mathrm{A}$（$20.82\ \mu\mathrm{A}$）对应 $W/L > 208.2$（$\approx 208$）。
