在单位增益跟随器中，于运放输出端（返回侧）与 $M_1$ 栅极（被驱动侧；$M_1$ 栅极对 $v_o$ 为反相输入端，$M_2$ 栅极交流接地）之间的节点 X 处采用双注入法。在不破坏直流工作点的前提下分别做电流注入（$\mathscr{R}'_i = -i_m/i_d$）与串联电压注入（$\mathscr{R}'_v = -v_m/v_d$），并在每个频率点按**复数**组合：

$$
\mathscr{R}(j\omega) = \left[\frac{1}{1 + \mathscr{R}'_i(j\omega)} + \frac{1}{1 + \mathscr{R}'_v(j\omega)}\right]^{-1} - 1 .
$$

运放参数（$L_{\text{eff}} = 8 - 0.6 - 1 = 6.4\ \mu\mathrm{m}$，$\lambda_n = 0.03125\ \mathrm{V^{-1}}$，$\lambda_p = 0.015625\ \mathrm{V^{-1}}$；$M_9$ 取 $(W/L)_{9,\text{eff}} \approx 0.39$，如 $4/10.3\ \mu\mathrm{m}$，导通电阻 $R_{M9} \approx 5.13\ \mathrm{k\Omega} \approx 1/g_{m6,\text{手算}}$；题中未给出结面积与结电容参数，故基准仿真只计栅电容和交叠电容）：

- 低频：手算估计 $\mathscr{R}_0 = a_0 \approx 4.3 \times 10^4$（$92.7\ \mathrm{dB}$），主极点 $f_{p1} \approx 72\ \mathrm{Hz}$；level-1 ngspice 仿真得 $\mathscr{R}_0 \approx 5.43 \times 10^4$（直流下为 $94.7\ \mathrm{dB}$；10 Hz 扫描起点处为 $5.36 \times 10^4$ / $94.6\ \mathrm{dB}$），主极点 $f_{p1} \approx 60\text{–}62\ \mathrm{Hz}$（相对直流为 $59.5\ \mathrm{Hz}$）。

(a) 四个频率处的回归比仿真值（ngspice，level-1 有效尺寸，栅电容 + 交叠电容，$M_9 = 4/10.3\ \mu\mathrm{m}$）：
- 1 kHz：$|\mathscr{R}| \approx 3228$（$70.2\ \mathrm{dB}$），$\angle\mathscr{R} \approx -86.6^\circ$（手算 $\approx 3.1 \times 10^3$，$69.8\ \mathrm{dB}$，约 $-86^\circ$）。此处 $|\mathscr{R}'_i| \gg |\mathscr{R}'_v|$，故 $\mathscr{R} \approx \mathscr{R}'_v$。
- 100 kHz：$|\mathscr{R}| \approx 32.3$（$30.2\ \mathrm{dB}$），$\angle\mathscr{R} \approx -90.1^\circ$（手算 $\approx 31$，$29.8\ \mathrm{dB}$，约 $-90^\circ$）。同样 $\mathscr{R} \approx \mathscr{R}'_v$。
- 10 MHz：$|\mathscr{R}| \approx 0.309$（$-10.2\ \mathrm{dB}$），$\angle\mathscr{R} \approx -105.9^\circ$（非主极点位于数十 MHz 以上——来自含 $C_c$、$C_{gs6}$ 及含 $M_1$ 栅极负载的输出节点的第二级极点、$M_3$–$M_4$ 电流镜节点、差分对尾节点以及 $R_Z$ 与 $M_9$ 的沟道电容；且 $R_{M9} = 5.13\ \mathrm{k\Omega}$ 略高于仿真值 $1/g_{m6} = 4.65\ \mathrm{k\Omega}$，使补偿零点移入左半平面约 $-45\ \mathrm{MHz}$ 处，因此 10 MHz 处附加相移仅约 $16^\circ$）。若将 $M_9$ 调至匹配仿真 $1/g_{m6} = 4.65\ \mathrm{k\Omega}$，10 MHz 处为 $|\mathscr{R}| \approx 0.305$（$-10.3\ \mathrm{dB}$）、$\angle\mathscr{R} \approx -114.2^\circ$；若额外计入典型漏/源结电容（如扩散区长度 $2\text{–}9\ \mu\mathrm{m}$），则 $|\mathscr{R}| \approx 0.30$、$\angle\mathscr{R} \approx -113^\circ$ 至 $-126^\circ$。
- 1 GHz：$|\mathscr{R}| \approx 1.38 \times 10^{-3}$（$-57.2\ \mathrm{dB}$），$\angle\mathscr{R} \approx -255.5^\circ$（计入结电容时约为 $(2.5\text{–}4)\times 10^{-4}$、$-261^\circ$ 至 $-269^\circ$）。在 1 GHz 处 $\mathscr{R}'_i$ 与 $\mathscr{R}'_v$ 单独均不接近 $\mathscr{R}$，必须使用复数组合。

(b) 幅值、相位、单位增益频率与稳定裕度：
- 单位增益频率：$f_u \approx 3.22\ \mathrm{MHz}$（手算 $g_{m1}/2\pi C_c \approx 3.1\ \mathrm{MHz}$）。
- 相位裕度：$\mathrm{PM} = 180^\circ + \angle\mathscr{R}(f_u) \approx 180^\circ - 95.4^\circ = 84.6^\circ$（若 $M_9$ 调至匹配仿真 $1/g_{m6}$ 约 $82^\circ$；若计入典型漏/源结电容约 $78^\circ\text{–}82^\circ$）。
- $-180^\circ$ 频率与增益裕度：无结电容且 $M_9 = 4/10.3\ \mu\mathrm{m}$ 时，相位在约 $119\text{–}120\ \mathrm{MHz}$ 处达到 $-180^\circ$，增益裕度 $\mathrm{GM} \approx 36.4\text{–}36.5\ \mathrm{dB}$。若将 $M_9$ 调至匹配仿真 $1/g_{m6}$，$-180^\circ$ 移至约 $65\ \mathrm{MHz}$（$\mathrm{GM} \approx 31.8\ \mathrm{dB}$）；若计入典型漏/源结电容，$-180^\circ$ 降至约 $30\text{–}56\ \mathrm{MHz}$，增益裕度约 $24\text{–}31\ \mathrm{dB}$。

![回归比幅值（dB）随对数频率（10 Hz 至 10 GHz）的变化：低频 94.6 dB，主极点约 62 Hz，以 −20 dB/十倍频下降，在 3.22 MHz 处穿过 0 dB，相位达到 −180° 处为 −36.5 dB](/q/grsim-09-43/solution-magnitude.zh.svg)

![回归比相位随对数频率的变化：约 1 kHz 至 1 MHz 接近 −90°，3.22 MHz 单位增益频率处为 −95.4°，120 MHz 处达到 −180°，高频趋于 −270°](/q/grsim-09-43/solution-phase.zh.svg)

## 评分说明

正确的仿真应给出：1 kHz 处 $|\mathscr{R}| \approx 3000\text{–}3300$（可接受约 $3100 \pm 25\%$，相位约 $-86^\circ$ 至 $-87^\circ$）；100 kHz 处约 $30\text{–}33$（可接受约 $31 \pm 15\%$，相位约 $-90^\circ$）；10 MHz 处远小于 1（约 $0.25\text{–}0.35$），相位位于约 $-100^\circ$ 至 $-140^\circ$ 之间（无结面积且 $M_9$ 按手算 $1/g_{m6}$ 取值时约 $-106^\circ$，$M_9$ 匹配仿真 $1/g_{m6}$ 时约 $-114^\circ$，计入典型漏/源结电容时约 $-113^\circ$ 至 $-126^\circ$）；1 GHz 处幅值很小（约 $10^{-4}\text{–}2 \times 10^{-3}$，展开相位约 $-255^\circ$ 至 $-270^\circ$）。稳定指标：单位增益频率约 $2.5\text{–}3.5\ \mathrm{MHz}$，相位裕度约 $65^\circ\text{–}86^\circ$（无结电容时约 $82^\circ\text{–}85^\circ$，计入结电容时略低），增益裕度为有限正值、量级在数十 dB（无结电容基准网表在约 $120\ \mathrm{MHz}$ 处约 $36\ \mathrm{dB}$，若重调 $M_9$ 和/或计入结电容则在约 $30\text{–}65\ \mathrm{MHz}$ 处约 $24\text{–}32\ \mathrm{dB}$）。必须给出幅值与相位曲线，且必须采用复数组合 $\mathscr{R} = [1/(1+\mathscr{R}'_i) + 1/(1+\mathscr{R}'_v)]^{-1} - 1$（仅组合幅值，或在 1 GHz 处直接将 $\mathscr{R}'_i$ 或 $\mathscr{R}'_v$ 当作 $\mathscr{R}$ 均属错误）。若单位增益频率远离约 $3\ \mathrm{MHz}$、10 MHz 相位掉至约 $-170^\circ$（伴随 $\mathrm{PM} \approx 53^\circ$、$\mathrm{GM} \approx 6\ \mathrm{dB}$）或出现负裕度，表明 $M_9$ 取值有误/缺失（未消除右半平面零点）、反馈极性接反或直流偏置/$\lambda$ 设置错误。
