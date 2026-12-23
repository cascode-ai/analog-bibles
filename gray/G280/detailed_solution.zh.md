# 详细步骤 - G280

与 MOS 版本一样，输出 $v_o$ 直接连回反相输入端，$v_i$ 驱动同相输入端：这是电压串联反馈（series–shunt feedback，输入串联求和、输出并联采样），采用二端口 $h$ 参数分析。基本放大器是运放后接 $npn$ 射极跟随器（emitter follower）；在理想偏置电流源负载且 $r_o = \infty$ 时，无载射极跟随器的电压增益恰为 $1$，因此只有输出电阻与 $\beta_0$ 有关。

### 第 1 步 — 小信号模型与射极跟随器参数

运放建模为两输入端之间的差分输入电阻 $R_i = 1\ \mathrm{M\Omega}$（其上电压 $v_x = v_+ - v_-$）与戴维南等效输出 $a_v v_x$ 串联 $R_o = 10\ \mathrm{k\Omega}$。对于偏置在 $I_C = 0.5\ \mathrm{mA}$、$r_o = \infty$、$r_b = 0$、$V_T = 26\ \mathrm{mV}$ 的 $npn$ 晶体管，混合 $\pi$ 参数为

$$
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} = \frac{1}{52}\ \mathrm{S} \approx 19.23\ \mathrm{mS},\qquad
r_\pi = \frac{\beta_0}{g_m} = (52\ \Omega)\beta_0.
$$

当 $\beta_0 = 100$ 时，$r_\pi = 5.2\ \mathrm{k\Omega}$（由 $1/g_m = 52\ \Omega$ 精确给出）。集电极接交流地（$V_{DD}$），发射极的理想偏置电流源在小信号下等效为开路。

### 第 2 步 — 反馈网络、基本放大器与环路传输

对于电压串联反馈，反馈二端口是一根将端口 2（输出 $v_o$ 对地）直接连至端口 1（反相输入端 $v_-$ 对地）的导线，满足 $v_{1f} = v_{2f}$、$i_{2f} = -i_{1f}$。其 $h$ 参数为

$$
h_{11f} = \left.\frac{v_{1f}}{i_{1f}}\right|_{v_{2f}=0} = 0,\qquad
h_{22f} = \left.\frac{i_{2f}}{v_{2f}}\right|_{i_{1f}=0} = 0,\qquad
f = h_{12f} = \left.\frac{v_{1f}}{v_{2f}}\right|_{i_{1f}=0} = 1.
$$

因此反馈网络不引入输入串联负载（$h_{11f} = 0$）或输出并联负载（$h_{22f} = 0$）。其正向馈通 $h_{21f} = -1$ 在标准二端口反馈分析中可忽略，因为 $|h_{21f}| = 1 \ll |h_{21a}| = a_v R_i / r_{oa} \approx 6.64\times 10^6$（$\beta_0 = 100$ 时）。

在基本放大器中，$h_{11f} = 0$ 将反相输入端接地，故 $v_x = v_i$；$h_{22f} = 0$ 使发射极无外部负载（仅接理想电流源）。于是小信号发射极电流 $i_e = 0$；由 $i_e = (\beta_0 + 1)i_b$ 及 $v_{be} = i_b r_\pi$ 可知 $i_b = 0$ 且 $v_{be} = 0$。$R_o$ 中没有信号电流，故 $v_b = a_v v_x$ 且 $v_o = v_e = v_b = a_v v_x$。基本放大器开环增益和环路传输（环路增益）为

$$
a = a_v = 1000,\qquad T = af = a_v = 1000,
$$

两者均与 $\beta_0$ 无关。

### 第 3 步 — 闭环增益

在电压串联负反馈（$f = 1$）下，

$$
\frac{v_o}{v_i} = \frac{a}{1+T} = \frac{a_v}{1+a_v} = \frac{1000}{1001} = 0.99900 \approx 0.9990,
$$

与 $\beta_0$ 无关。

### 第 4 步 — 输入电阻

基本放大器的输入电阻为 $r_{ia} = R_i + h_{11f} = R_i = 1\ \mathrm{M\Omega}$。输入端串联求和使其乘以 $1 + T$：

$$
R_{in} = r_{ia}(1+T) = R_i(1+a_v) = (1\ \mathrm{M\Omega})(1001) = 1001\ \mathrm{M\Omega} = 1.001\ \mathrm{G\Omega} \approx 1.00\ \mathrm{G\Omega},
$$

与 $\beta_0$ 无关。

### 第 5 步 — 输出电阻

求基本放大器的输出电阻 $r_{oa}$ 时，令 $v_i = 0$（结合 $h_{11f} = 0$ 得 $v_x = 0 \Rightarrow a_v v_x = 0$，基极经 $R_o$ 接地），并在发射极施加测试电压 $v_t$。基极电流满足 $v_b = -i_b R_o$ 与 $v_t = v_b - i_b r_\pi = -i_b(R_o + r_\pi)$，流入发射极的测试电流为 $i_t = -i_e = -(\beta_0 + 1)i_b$。由此可见基极侧电阻折算到发射极时除以 $\beta_0 + 1$：

$$
r_{oa} = \frac{v_t}{i_t} = \frac{R_o + r_\pi}{\beta_0 + 1} = \frac{R_o + \beta_0/g_m}{\beta_0 + 1} = \frac{10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0}{\beta_0 + 1}.
$$

输出端并联采样将 $r_{oa}$ 除以 $1 + T = 1 + a_v$：

$$
R_{out} = \frac{r_{oa}}{1+T} = \frac{R_o + \beta_0/g_m}{(\beta_0+1)(1+a_v)} = \frac{10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0}{1001(\beta_0+1)}.
$$

当 $\beta_0 = 100$ 时，未舍入的基本放大器输出电阻为

$$
r_{oa} = \frac{10\ \mathrm{k\Omega} + 5.2\ \mathrm{k\Omega}}{101} = 150.495\ \Omega \approx 150.5\ \Omega,
$$

从而得到

$$
R_{out} = \frac{150.495\ \Omega}{1001} = 0.1503\ \Omega \approx 0.150\ \Omega.
$$

### 合理性检查

- 由于 $1/g_m = 52\ \Omega < R_o = 10\ \mathrm{k\Omega}$，$R_{out}$ 随 $\beta_0$ 增大而单调减小，$\beta_0 \to \infty$ 时趋于 $1/[g_m(1+a_v)] = 52\ \Omega / 1001 = 0.0519\ \Omega \approx 0.052\ \Omega$；在二端口分析下，$T$、$v_o/v_i$ 与 $R_{in}$ 均与 $\beta_0$ 无关。
- 若保留 $h_{21f} = -1$（精确节点/回归比分析），环路传输仅因 $r_{oa}/R_i \approx 0.015\%$ 略降至 $999.85$（$\beta_0 = 100$），而 $v_o/v_i$、$R_{in}$ 和 $R_{out}$ 在至少五位有效数字内保持不变。
