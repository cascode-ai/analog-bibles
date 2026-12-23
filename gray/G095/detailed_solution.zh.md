# 详细步骤 - G095

两个二极管连接的晶体管 $Q_1$、$Q_2$ 使 $Q_3$ 的基极比地高两个基极–发射极压降。$Q_3$ 自身的 $V_{BE}$ 用掉其中一个，另一个就加在 700-Ω 发射极电阻上，从而设定 $I_{OUT}$。先求 $I_{IN}$，再解输出回路的 KVL 方程，最后计算带发射极负反馈（emitter degeneration）的 $Q_3$ 的小信号输出电阻。

### 第 1 步 — 输入电流

所有晶体管相同且工作在正向放大区。忽略基极电流（以及 $Q_1$、$Q_2$ 极小的直流 Early 效应，因其 $V_{CE}=V_{BE}\ll V_A$），13.7-kΩ 电阻流过 $I_{IN}=I_{C1}=I_{C2}$，依次经串联的 $Q_2$ 和 $Q_1$ 到地：

$$
I_{IN}=\frac{15\ \mathrm V-2V_{BE}}{13.7\ \mathrm{k\Omega}},\qquad V_{BE}=V_T\ln\frac{I_{IN}}{I_S}.
$$

从初值 $V_{BE}^{(0)}=0.7\ \mathrm V$ 出发，得 $I_{IN}^{(0)}=(15\ \mathrm V-1.4\ \mathrm V)/13.7\ \mathrm{k\Omega}=0.993\ \mathrm{mA}$。迭代至收敛得 $V_{BE}=(26\ \mathrm{mV})\ln(0.9961\ \mathrm{mA}/5\times10^{-15}\ \mathrm A)=0.6765\ \mathrm V$（$\approx 0.676\ \mathrm V$，$2V_{BE}=1.353\ \mathrm V$），以及

$$
I_{IN}=\frac{15\ \mathrm V-1.3529\ \mathrm V}{13.7\ \mathrm{k\Omega}}=0.9961\ \mathrm{mA}\approx 0.996\ \mathrm{mA}.
$$

### 第 2 步 — 输出电流

从 $Q_3$ 的基极到地列 KVL，一侧经二极管堆叠，另一侧经 $Q_3$ 和发射极电阻 $R_E=700\ \Omega$（忽略基极电流，故 $I_{E3}\approx I_{C3}=I_{OUT}$）：

$$
2V_{BE}(I_{IN})=V_{BE3}(I_{OUT})+I_{OUT}R_E
\quad\Rightarrow\quad
I_{OUT}R_E=V_{BE}(I_{IN})+V_T\ln\frac{I_{IN}}{I_{OUT}} .
$$

由于 $I_{OUT}\approx I_{IN}$，对数项很小。取 $V_{BE3}\approx V_{BE}(I_{IN})$ 作为初始估计，得 $I_{OUT}^{(0)}=0.6765\ \mathrm V/700\ \Omega=0.9664\ \mathrm{mA}$（$\approx 0.966\ \mathrm{mA}$）。将该估计值代入右端，得

$$
I_{OUT}^{(1)}=\frac{0.6765\ \mathrm V+(26\ \mathrm{mV})\ln(0.9961/0.9664)}{700\ \Omega}=\frac{0.6772\ \mathrm V}{700\ \Omega}=0.9675\ \mathrm{mA},
$$

再迭代一次即可确认收敛于 $I_{OUT}=0.9675\ \mathrm{mA}\approx 0.967\ \mathrm{mA}$（$\approx 0.97\ \mathrm{mA}$，此时 $V_{BE3}=0.6757\ \mathrm V$）。

若在 $R_E$ 中保留发射极电流 $(\beta_F+1)I_{OUT}/\beta_F$，结果为 $0.963\ \mathrm{mA}$（若保留全部基极电流，则为 $0.962\ \mathrm{mA}$）。若对三个晶体管（$Q_1$、$Q_2$、$Q_3$）均取 $V_{BE}=0.7\ \mathrm V$，则 $I_{IN}=0.993\ \mathrm{mA}$，$I_{OUT}=0.7\ \mathrm V/700\ \Omega=1.00\ \mathrm{mA}$。

### 第 3 步 — 小信号参数

用未舍入的 $I_{OUT}=0.9675\ \mathrm{mA}$ 计算 $Q_3$ 的混合 $\pi$ 小信号参数（题给 $r_b=0$、$r_\mu\to\infty$）：

$$
g_{m3}=\frac{I_{OUT}}{V_T}=\frac{0.9675\ \mathrm{mA}}{26\ \mathrm{mV}}=37.21\ \mathrm{mA/V},\qquad
r_{\pi3}=\frac{\beta_0}{g_{m3}}=5.375\ \mathrm{k\Omega},\qquad
r_{o3}=\frac{V_A}{I_{OUT}}=\frac{130\ \mathrm V}{0.9675\ \mathrm{mA}}=134.4\ \mathrm{k\Omega}.
$$

在 $Q_3$ 的基极处，两只二极管连接的晶体管 $Q_1$、$Q_2$ 导通电流为 $I_{IN}=0.9961\ \mathrm{mA}$，故 $g_{m1}=g_{m2}=I_{IN}/V_T=38.31\ \mathrm{mA/V}$，单只二极管连接管的小信号电阻为 $r_d=(1/g_{m1})\|r_{\pi1}\|r_{o1}=25.97\ \Omega\approx 1/g_{m1}=26.1\ \Omega$。两只串联后再与 $13.7\ \mathrm{k\Omega}$ 并联，得基极戴维南等效电阻为

$$
R_B=(2r_d)\,\|\,13.7\ \mathrm{k\Omega}=51.7\ \Omega\approx\left(\frac{2}{g_{m1}}\right)\|\,13.7\ \mathrm{k\Omega}=52.0\ \Omega\approx 52\ \Omega.
$$

### 第 4 步 — 输出电阻

在 $Q_3$ 集电极施加小信号测试电压 $v_t$，设流入集电极的测试电流为 $i_t$。$Q_3$ 为三端器件，其发射极经 $R_E$ 接地、基极经 $R_B$ 接地，因此对晶体管超节点列 KCL 可知，全部测试电流 $i_t$ 经 $R_E$ 与 $(r_{\pi3}+R_B)$ 的并联支路流回地：

$$
v_e = i_t\left[R_E\,\|\,(r_{\pi3}+R_B)\right] = i_t\,\frac{R_E(r_{\pi3}+R_B)}{r_{\pi3}+R_E+R_B}.
$$

由 $r_{\pi3}$ 与 $R_B$ 的分压关系得基极–发射极电压：

$$
v_{be3} = v_b - v_e = -v_e\,\frac{r_{\pi3}}{r_{\pi3}+R_B}.
$$

对集电极节点列 KCL 有 $i_t = g_{m3}v_{be3} + i_{r_{o3}}$。由于 $v_{be3}$ 为负，受控电流源相当于向上从集电极抽走电流，从而使向下流过 $r_{o3}$ 的电流增大为

$$
i_{r_{o3}} = i_t - g_{m3}v_{be3} = i_t + g_{m3}v_e\,\frac{r_{\pi3}}{r_{\pi3}+R_B}.
$$

于是 $v_t = v_e + i_{r_{o3}}r_{o3}$，代入 $v_e$ 即得精确的输出电阻表达式：

$$
R_o = \frac{v_t}{i_t} = R_E\,\|\,(r_{\pi3}+R_B) + r_{o3}\left[1+\frac{g_{m3}R_Er_{\pi3}}{r_{\pi3}+R_E+R_B}\right].
$$

因为 $R_E\|(r_{\pi3}+R_B)=620\ \Omega$ 远小于 $r_{o3}(1+\cdots)$，忽略该加性项即可得到带发射极负反馈的标准输出电阻公式，且在 $R_B\ll r_{\pi3}$ 时进一步化简为：

$$
R_o \approx r_{o3}\left[1+\frac{g_{m3}R_Er_{\pi3}}{r_{\pi3}+R_E+R_B}\right] \approx r_{o3}\left[1+g_{m3}\left(R_E\,\|\,r_{\pi3}\right)\right]\quad(R_B\ll r_{\pi3}).
$$

用 $R_B=51.7\ \Omega$（及未舍入中间值）计算精确表达式：

$$
R_o = 620\ \Omega + (134.4\ \mathrm{k\Omega})\left[1+\frac{(37.21\ \mathrm{mA/V})(700\ \Omega)(5.375\ \mathrm{k\Omega})}{5.375\ \mathrm{k\Omega}+700\ \Omega+51.7\ \Omega}\right] = 620\ \Omega + (134.4\ \mathrm{k\Omega})(23.85) = 3.21\ \mathrm{M\Omega}\approx 3.2\ \mathrm{M\Omega}.
$$

若忽略 $R_B$，则 $R_E\|r_{\pi3}=700\ \Omega\,\|\,5.375\ \mathrm{k\Omega}=619.3\ \Omega$，得

$$
R_o \approx (134.4\ \mathrm{k\Omega})\left[1+(37.21\ \mathrm{mA/V})(619.3\ \Omega)\right] = (134.4\ \mathrm{k\Omega})(24.05) = 3.23\ \mathrm{M\Omega}\approx 3.2\ \mathrm{M\Omega}.
$$

计入 $R_B\approx 52\ \Omega$ 仅使 $R_o$ 降低 $0.8\%$（由 $3.23\ \mathrm{M\Omega}$ 降至 $3.21\ \mathrm{M\Omega}$）。一部分发射极小信号电流经基极支路（$r_{\pi3}+R_B$）返回地，因此乘以 $g_{m3}$ 的是 $R_E\|r_{\pi3}$ 而不是 $R_E$；只用 $R_E$ 会把 $R_o$ 高估为 $134.4\ \mathrm{k\Omega}[1+(37.21\ \mathrm{mA/V})(700\ \Omega)]\approx 3.63\ \mathrm{M\Omega}\approx 3.6\ \mathrm{M\Omega}$。
