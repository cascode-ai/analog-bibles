# 详细步骤 - A073

该电路是由 MOSFET 开关 M1 的导通电阻与 $2\ \mathrm{pF}$ 负载电容 $C_L$ 构成的单极点 $RC$ 低通滤波器。降低栅极电压会减小 M1 的过驱动电压，从而增大导通电阻、降低 $-3\ \mathrm{dB}$ 转折频率。下面先求计入体效应后的新直流工作点，再由非饱和区平方律推导 $r_{ON}$ 与传递函数、核对原 $5\ \mathrm{V}$ 基准，最后画出所得伯德图。

### 第 1 步 — M1 的新直流工作点

直流时负载电容 $C_L = 2\ \mathrm{pF}$ 相当于开路，不取直流电流（$I_D = 0$）。只要 M1 导通，零漏极电流就要求漏源电压为零（$V_{DS} = 0$），因此源极和漏极均处于 $V_S = V_D = V_{DC} = 3\ \mathrm{V}$。由于衬底接地（$V_B = 0$），源-体反偏电压保持不变，$V_{SB} = 3\ \mathrm{V}$。

由体效应公式 $V_T = V_{T0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB}} - \sqrt{2|\phi_F|}\right)$ 得

$$
V_T = 0.7\ \mathrm{V} + 0.4\ \mathrm{V^{1/2}}\big(\sqrt{0.7\ \mathrm{V} + 3.0\ \mathrm{V}} - \sqrt{0.7\ \mathrm{V}}\big)
= 0.7 + 0.4(1.9235 - 0.8367)
= 1.1348\ \mathrm{V} \approx 1.135\ \mathrm{V}.
$$

将栅极电压改为 $V_G = 4.5\ \mathrm{V}$ 后，

$$
V_{GS} = 4.5\ \mathrm{V} - 3\ \mathrm{V} = 1.5\ \mathrm{V}, \qquad
V_{GS} - V_T = 1.5\ \mathrm{V} - 1.1348\ \mathrm{V} = 0.3652\ \mathrm{V} \approx 0.365\ \mathrm{V},
$$

而栅极为 $5\ \mathrm{V}$ 时过驱动电压为 $V_{GS} - V_T = 2.0\ \mathrm{V} - 1.1348\ \mathrm{V} = 0.8652\ \mathrm{V} \approx 0.865\ \mathrm{V}$。由于 $V_{GS} - V_T > 0 = V_{DS}$，M1 仍处于导通的非饱和区（三极管区）。

### 第 2 步 — 小信号导通电阻与频率响应

在非饱和区，n 沟道晶体管的平方律漏极电流方程为

$$
i_D = K'\frac{W}{L}\left[(v_{GS} - V_T)v_{DS} - \frac{1}{2}v_{DS}^2\right].
$$

在直流工作点 $V_{DS} = 0$ 处线性化可得 $g_m = \left.\partial i_D/\partial v_{GS}\right|_{V_{DS}=0} = K'(W/L)V_{DS} = 0$ 且 $g_{mb} = \left.\partial i_D/\partial v_{BS}\right|_{V_{DS}=0} = 0$，而沟道电导为

$$
g_{ds} = \left.\frac{\partial i_D}{\partial v_{DS}}\right|_{V_{DS}=0} = K'\frac{W}{L}(V_{GS} - V_T)
\implies
r_{ON} = \frac{1}{g_{ds}} = \frac{1}{K'(W/L)(V_{GS} - V_T)}.
$$

因此，M1 在小信号下等效为接在 $v_{in}$ 与 $v_{out}$ 之间的纯线性电阻 $r_{ON}$（体效应仅通过改变直流阈值电压 $V_T$ 发挥作用）。由于 M1 没有寄生电容，$r_{ON}$ 与 $C_L$ 组成的分压网络给出

$$
\frac{v_{out}}{v_{in}}(j\omega)
= \frac{1/(j\omega C_L)}{r_{ON} + 1/(j\omega C_L)}
= \frac{1}{1 + j\omega r_{ON} C_L}
= \frac{1}{1 + j f / f_{-3\mathrm{dB}}},
\qquad
f_{-3\mathrm{dB}} = \frac{1}{2\pi r_{ON} C_L}.
$$

作为合理性检查，在 $V_G = 5\ \mathrm{V}$ 时，$r_{ON,5} = [(110\ \mu\mathrm{A/V^2})(2.64)(0.86525\ \mathrm{V})]^{-1} = 3.980\ \mathrm{k\Omega}$，对应 $f_{-3\mathrm{dB},5} = [2\pi(3.980\ \mathrm{k\Omega})(2\ \mathrm{pF})]^{-1} = 20.00\ \mathrm{MHz}$，与题给 $20\ \mathrm{MHz}$ 基准完全一致。

在 $V_G = 4.5\ \mathrm{V}$ 时，用未舍入中间值计算：

$$
r_{ON} = \frac{1}{(110\ \mu\mathrm{A/V^2})(2.64)(0.36525\ \mathrm{V})} = 9.428\ \mathrm{k\Omega} \approx 9.43\ \mathrm{k\Omega},
$$

$$
f_{-3\mathrm{dB}} = \frac{1}{2\pi (9.428\ \mathrm{k\Omega})(2\ \mathrm{pF})} = 8.441\ \mathrm{MHz} \approx 8.44\ \mathrm{MHz}.
$$

等价地，由于 $f_{-3\mathrm{dB}} \propto (V_{GS} - V_T)$，新转折频率与过驱动电压成正比：

$$
f_{-3\mathrm{dB}} = 20\ \mathrm{MHz} \times \frac{0.36525\ \mathrm{V}}{0.86525\ \mathrm{V}} = 8.44\ \mathrm{MHz},
$$

即降低为原来的 $1/2.37$（$0.86525 / 0.36525 = 2.37$），尽管栅极电压只改变了 $10\%$。所得频率响应为

$$
\frac{v_{out}}{v_{in}}(j\omega) = \frac{1}{1 + j f / (8.44\ \mathrm{MHz})}, \qquad
\left|\frac{v_{out}}{v_{in}}\right| = \frac{1}{\sqrt{1 + (f / 8.44\ \mathrm{MHz})^2}}, \qquad
\angle\frac{v_{out}}{v_{in}} = -\arctan\left(\frac{f}{8.44\ \mathrm{MHz}}\right).
$$

### 第 3 步 — 伯德图

![伯德幅频图：8.44 MHz 以下为 0 dB，转折频率处 −3 dB，之后以 −20 dB/十倍频程下降，84.4 MHz 处为 −20 dB；虚线为原 20 MHz 渐近线](/q/A073/solution-curves.zh.svg)

低频时幅值为 $0\ \mathrm{dB}$（没有直流电流，直流增益不变），在 $f_{-3\mathrm{dB}} = 8.44\ \mathrm{MHz}$ 处为 $-3.0\ \mathrm{dB}$，此后以 $-20\ \mathrm{dB}$/十倍频程（$-6\ \mathrm{dB}$/倍频程）下降：在 $10 f_{-3\mathrm{dB}} = 84.4\ \mathrm{MHz}$ 处为 $-20\ \mathrm{dB}$，在 $20 f_{-3\mathrm{dB}} = 169\ \mathrm{MHz}$ 处为 $-26\ \mathrm{dB}$。在对数频率轴上，渐近幅频曲线相当于将原 $20\ \mathrm{MHz}$ 曲线向左平移 $2.37$ 倍。

![伯德相频图：相位从 0° 变到 −90°，在 8.44 MHz 处为 −45°；虚线为原 20 MHz 响应](/q/A073/solution-phase.zh.svg)

相位从低频（$f \ll 8.44\ \mathrm{MHz}$）时的 $0^\circ$ 平滑变化到高频（$f \gg 8.44\ \mathrm{MHz}$）时的 $-90^\circ$，在 $8.44\ \mathrm{MHz}$ 转折频率处为 $-45^\circ$（相对原 $20\ \mathrm{MHz}$ 响应同样向左平移 $2.37$ 倍）。
