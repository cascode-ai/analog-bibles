# 详细步骤 - R237

**思路：** 节点 X 直接驱动 $M_1$ 和 $M_2$ 的栅极，因此 $V_X = V_{GS1}$，由 $I_{REF}$ 决定。$V_b$ 通过 $M_0$ 设定节点 A 的电压，$V_A = V_b - V_{GS0}$；它必须足够高，使 $M_1$ 保持饱和（$V_A \ge V_{ov1}$），又必须足够低，使 $M_0$ 保持饱和（$V_X - V_A \ge V_{ov0}$）。$M_0$ 的源极比接地的衬底高 $V_A$，因此其阈值电压（threshold voltage）要计入体效应。

### 第 1 步 — $V_X$ 与两个过驱动电压

$(W/L)_1 = (W/L)_2 = 20/0.5 = 40$，$(W/L)_0 = (W/L)_3 = 60/0.5 = 120$。在该低压共源共栅电流镜中，$V_b$ 的可接受范围即为同时保证基准支路 $M_0$、$M_1$ 饱和的区间（当输出端电压余度足够时，这也同时保证匹配的输出下管 $M_2$ 饱和）。$M_1$ 和 $M_0$ 均流过 $I_{REF} = 100\ \mu\mathrm A$，按常规 CMOS 工艺约定所有 NMOS 衬底接地。

由表 2.1（`UO = 350 cm^2/V/s`，`TOX = 9e-9 m`）及 $\varepsilon_{ox}=3.9\varepsilon_0$，得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$，从而 $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$。作直流偏置一阶近似（忽略表 2.1 的 $\lambda=0.1\ \mathrm{V^{-1}}$，其对边界的偏移不足 $9\ \mathrm{mV}$），饱和平方律为 $I_D=\mu_n C_{ox}(W/L)V_{ov}^2/2$。分别解出两管的过驱动电压。

$$V_{ov1} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(134\ \mu\mathrm{A/V^2})(40)}} = \sqrt{0.03731\ \mathrm{V^2}} = 0.193\ \mathrm{V}, \qquad V_X = V_{GS1} = 0.7 + 0.193 = 0.893\ \mathrm{V}$$

（$M_1$ 的 $V_{SB} = 0$；这要求 $M_1$ 处于饱和，即下面的第一个条件）。

$$V_{ov0} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(134\ \mu\mathrm{A/V^2})(120)}} = \sqrt{0.01244\ \mathrm{V^2}} = 0.112\ \mathrm{V} .$$

$M_0$ 的 $V_{SB0} = V_A$，因此

$$V_{TH0}(V_A) = 0.7 + 0.45\left(\sqrt{0.9 + V_A} - \sqrt{0.9}\right), \qquad \sqrt{0.9} = 0.9487 ,$$

$$V_A = V_b - V_{GS0} = V_b - V_{TH0}(V_A) - V_{ov0} .$$

提高 $V_b$ 会抬高 $V_A$，因此每个饱和条件都转化为 $V_b$ 的一个界限。

### 第 2 步 — 下限：$M_1$ 饱和

$V_{DS1} \ge V_{GS1} - V_{TH1}$ 意味着

$$V_A \ge V_{ov1} = 0.193\ \mathrm{V} .$$

在临界点 $V_A = 0.193$ V 处：

$$V_{TH0} = 0.7 + 0.45\left(\sqrt{0.9 + 0.193} - 0.9487\right) = 0.7 + 0.45(1.0455 - 0.9487) = 0.7 + 0.0436 = 0.744\ \mathrm{V} ,$$

$$V_{GS0} = V_{TH0} + V_{ov0} \approx 0.855\ \mathrm{V}, \qquad V_{b,min} = V_A + V_{GS0} = 0.193 + 0.855 = 1.048\ \mathrm{V} .$$

### 第 3 步 — 上限：$M_0$ 饱和

$M_0$ 的漏极在 X，源极在 A，因此 $V_{DS0} \ge V_{ov0}$ 意味着

$$V_X - V_A \ge V_{ov0} \quad\Longleftrightarrow\quad V_A \le V_X - V_{ov0} \approx 0.782\ \mathrm{V} .$$

在临界点 $V_A = 0.782$ V 处：

$$V_{TH0} = 0.7 + 0.45\left(\sqrt{0.9 + 0.782} - 0.9487\right) = 0.7 + 0.45(1.2968 - 0.9487) = 0.7 + 0.1566 = 0.857\ \mathrm{V},$$

$$V_{b,max} = V_A + V_{TH0} + V_{ov0} \approx 1.750\ \mathrm{V} .$$

等价地，由 $V_b - V_X \le V_{TH0}$ 得 $V_{b,max} = V_X + V_{TH0} = 0.893 + 0.857 = 1.750$ V。

### 第 4 步 — 与不计体效应时的比较

若始终取 $V_{TH0} = 0.7$ V：

$$V_{b,min} = V_{ov1} + 0.7 + V_{ov0} \approx 1.005\ \mathrm{V}, \qquad V_{b,max} = V_X + 0.7 = 1.593\ \mathrm{V} .$$

体效应使上下两个界限都升高：在下限处升高 44 mV（此时 $V_{SB0}$ 较小），在上限处升高 157 mV（此时它较大）。若保留表 2.1 的 $\lambda=0.1\ \mathrm{V^{-1}}$，算得 $V_X\approx0.886$–$0.891\ \mathrm V$、$V_b\in[1.042,\ 1.742]\ \mathrm V$，验证 $\lambda=0$ 一阶近似的误差不足 $9\ \mathrm{mV}$。
