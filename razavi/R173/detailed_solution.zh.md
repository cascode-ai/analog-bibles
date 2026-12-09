# 详细步骤 - R173

### 第 1 步 — 建立直流偏置方程

按常规 CMOS 衬底连接（NMOS 衬底接地、PMOS 衬底接 $V_{DD}$），直流偏置采用 $\lambda=0$ 的饱和区和线性区平方律，第 3 步再将表 2.1 的 $\lambda$ 用于小信号输出电导。由表 2.1（$t_{ox}=9\times 10^{-9}\ \mathrm{m}$，$\varepsilon_{ox}=3.9\varepsilon_0\approx 3.45\times 10^{-11}\ \mathrm{F/m}$，$U_{On}=350\ \mathrm{cm^2/V/s}$，$U_{Op}=100\ \mathrm{cm^2/V/s}$）得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$、$\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$。记每支路电流为 $I$，公共源节点电压为 $p=V_P$，输入 NMOS 的过驱动电压为 $a$，漏源电压为 $q=V_X-p$。器件系数为

$$
\beta_n=\mu_nC_{ox}(W/L)_{1,2,SS}=13.4\ \mathrm{mA/V^2},
\qquad
\beta_p=\mu_pC_{ox}(W/L)_{3,4}=0.768\ \mathrm{mA/V^2}.
$$

按固定栅偏置电流源模型，设尾 NMOS 栅压固定于使其饱和电流为 $I_{SS,\mathrm{nom}}=0.5\ \mathrm{mA}$ 的值。令 $u$ 为该固定栅极过驱动电压，其栅极电压为 $V_{TH0}+u\approx0.973$ V。尾管和输入 NMOS 均在线性区时，电流方程为

$$
\begin{aligned}
u&=\sqrt{2I_{SS,\mathrm{nom}}/\beta_n}=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}\approx0.27318\ \mathrm{V},\\
V_{TH1}(p)&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+p}-\sqrt{2|\phi_F|}\right),\\
a(p)&=V_{in,CM}-p-V_{TH1}(p),\\
2I&=\beta_n(up-p^2/2),\\
I&=\beta_n(aq-q^2/2).
\end{aligned}
$$

导通的 PMOS 二极管满足 $V_{SD}=V_{SG}$，处于饱和区，压降为 $|V_{THP}|+\sqrt{2I/\beta_p}$。用输入管电流式求 $q$，取满足 $0\le q\le a$ 的根。

$$
\begin{aligned}
q&=a-\sqrt{a^2-2I/\beta_n},\\
V_{DD}&=p+q+|V_{THP}|+\sqrt{2I/\beta_p}.
\end{aligned}
$$

由此得到以 $p$ 为参数的偏置曲线。在边界前，随 $p$ 上升，$I$ 增大、$a$ 减小、$q$ 增大，因此可对 $p$ 二分求解指定 $V_{DD}$ 下的偏置。

### 第 2 步 — 确定截止和饱和边界

当 $0\le V_{DD}\le0.8$ V 时，因 $V_{SG}\le |V_{THP}|$，PMOS 二极管截止。导通的 NMOS 通路使 $V_X=V_Y=p=0$。此时 $q=0$，输入管跨导和差分增益均为零。

输入管达到 $q=a$ 时进入饱和区，线性区的根与饱和区电流 $I=\beta_n a^2/2$ 相接。令该电流等于尾电流的一半，得到边界方程。

$$
a(p)^2=\frac{2I}{\beta_n}=up-\frac{p^2}{2}.
$$

导通解为 $p=0.25147$ V，小于 $u$，因此尾管仍在线性区。此时 $I=0.24842$ mA，$q=a=0.19256$ V，$V_X=p+q=0.44403$ V。加上二极管压降 1.60432 V，得 $V_{DD}=2.04835$ V。超过边界后，在 $\lambda=0$ 的直流方程中，$I$ 和 $p$ 不再随电源变化。电源升高只会抬高漏极电位，使输入管保持饱和。

### 第 3 步 — 求各工作区的差分增益

差分激励下两栅极摆幅等大反向，由对称性 $P$ 为交流虚地。增益幅值等于 $g_{m1}$ 除以漏极到交流地的小信号总电导。对平方律求导得到下表的输入管电导。二极管负载贡献 $g_{m3}=\sqrt{2\beta_p I}$。

| $M_1,M_2$ 的工作区 | $g_{m1}$ | $g_{ds1,0}$ |
|---|---|---|
| 线性区 | $\beta_n q$ | $\beta_n(a-q)$ |
| 饱和区 | $\sqrt{2\beta_n I}$ | 0 |

$$
|A_{v,0}|=\frac{g_{m1}}{g_{m3}+g_{ds1,0}},
\qquad
|A_{v,\lambda}|\approx\frac{g_{m1}}{g_{m3}+g_{ds1,0}+(\lambda_n+\lambda_p)I}.
$$

第二式在同一偏置上把 $\lambda_n I$ 和 $\lambda_p I$ 作为小信号并联电导，因此在线性区向饱和区过渡时仍连续。若将 $\lambda$ 纳入直流电流模型，过渡边界可能移动，平台也可能随电源变化。

当 $V_{DD}=1.50$ V 时，由第 1 步得 $p\approx0.08608$ V、$q\approx0.02600$ V、$a\approx0.39397$ V、$I\approx0.13273$ mA。输入管处于线性区，$g_{m1}\approx0.3484$ mS、$g_{ds1,0}\approx4.9308$ mS、$g_{m3}\approx0.4515$ mS。忽略 $\lambda$ 的增益为 $0.3484/(4.9308+0.4515)\approx0.06473$ V/V。在增量估算中，分母再加 $(0.1+0.2)\ \mathrm{V^{-1}}\times0.13273\ \mathrm{mA}\approx0.03982$ mS。

到达边界时 $g_{ds1,0}$ 降为零，且 $g_{m1}=\beta_n a=\sqrt{2\beta_n I}$，因此两条增益曲线均连续接入各自的平台。不计调制的平台为 $\sqrt{\beta_n/\beta_p}=4.177$ V/V。计入并联电导后得到 $2.5803/(0.6177+0.0745)\approx3.727$ V/V，式中电导单位均为 mS。

| $V_{DD}$ (V) | $\lvert A_{v,0}\rvert$ (V/V) | $\lvert A_{v,\lambda}\rvert$ (V/V) |
|---|---|---|
| 0.80 | 0 | 0 |
| 1.00 | 0.00424 | 0.00424 |
| 1.50 | 0.06473 | 0.06425 |
| 1.80 | 0.2540 | 0.2493 |
| 1.90 | 0.5108 | 0.4965 |
| 2.00 | 1.5943 | 1.5056 |
| 2.04835–3.00 | 4.177 | 3.727 |

![差分增益幅值随电源电压的变化，两条曲线对应两种增益模型](/q/R173/solution-gain.zh.svg)

**常见错误：** 把平台向低电源电压延伸。在电源电压较低的线性区，输入管的 $q$ 小且漏极电导不可忽略。在 0.80 V 以下，二极管负载截止。
