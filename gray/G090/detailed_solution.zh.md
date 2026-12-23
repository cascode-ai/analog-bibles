# 详细步骤 - G090

在 $I_{OUT}$ 固定时，唯一可自由选择的设计量是输入电流 $I_{IN}$。$I_{IN}$ 越大，$R_1$ 可以越小，但电流比 $I_{IN}/I_{OUT}$ 随之增大，需要更大的 $R_2$。把两个电阻都写成 $I_{IN}$ 的函数，相加后令总电阻的导数为零即可求得极小值。

### 第 1 步 — 两个电阻与 $I_{IN}$ 的关系

设两只相同的 NPN 晶体管均工作在正向放大区（$Q_1$ 为二极管连接，$V_{BC1}=0$；$Q_2$ 集电极偏置足以使其保持正向放大）。忽略基极电流时，$I_{C1}=I_{IN}$，$I_{E2}=I_{C2}=I_{OUT}$。电阻 $R_1$ 流过 $I_{IN}$ 且压降为 $V_{CC}-V_{BE1}$；沿基极–发射极回路列 KVL 得 $V_{BE1}-V_{BE2}=I_{E2}R_2=I_{OUT}R_2$。忽略厄利效应，并对相同器件（$I_{S1}=I_{S2}=I_S$）应用指数集电极电流关系 $I_C=I_S\exp(V_{BE}/V_T)$，有

$$
R_1=\frac{V_{CC}-V_{BE1}}{I_{IN}},\qquad R_2=\frac{V_T}{I_{OUT}}\ln\frac{I_{IN}}{I_{OUT}} \quad (I_{IN}\ge I_{OUT}).
$$

由于 $V_{BE1}=V_T\ln(I_{IN}/I_S)$ 仅随 $I_{IN}$ 对数变化，求导时可将 $V_{CC}-V_{BE1}$ 视为常数。（若直接对 $V_{BE1}(I_{IN})$ 求导，仅使 $dR_1/dI_{IN}=-(V_{CC}-V_{BE1}+V_T)/I_{IN}^2$ 中多出 $V_T$ 一项，对最优点的偏移仅为 $V_T/(V_{CC}-V_{BE1})<0.1\%$。）

### 第 2 步 — 使总电阻最小

$$
R_T(I_{IN})=R_1+R_2=\frac{V_{CC}-V_{BE1}}{I_{IN}}+\frac{V_T}{I_{OUT}}\ln\frac{I_{IN}}{I_{OUT}},
$$

$$
\frac{dR_T}{dI_{IN}}=-\frac{V_{CC}-V_{BE1}}{I_{IN}^2}+\frac{V_T}{I_{OUT}I_{IN}}=0
\quad\Rightarrow\quad
I_{IN}=\frac{(V_{CC}-V_{BE1})\,I_{OUT}}{V_T}.
$$

在该驻点处，

$$
\frac{d^2R_T}{dI_{IN}^2}=\frac{2(V_{CC}-V_{BE1})}{I_{IN}^3}-\frac{V_T}{I_{OUT}I_{IN}^2}=\frac{V_T}{I_{OUT}I_{IN}^2}>0,
$$

且 $dR_T/dI_{IN}$ 在 $I_{IN}>0$ 上仅由负变正一次，故为唯一全局极小值（且 $I_{IN}/I_{OUT}=(V_{CC}-V_{BE1})/V_T\gg 1$，满足 $R_2>0$）。将 $I_{IN}$ 代回 $R_1$ 与 $R_2$，得

$$
R_1=\frac{V_T}{I_{OUT}},\qquad R_2=\frac{V_T}{I_{OUT}}\ln\frac{V_{CC}-V_{BE1}}{V_T}\approx\frac{V_T}{I_{OUT}}\ln\frac{V_{CC}}{V_T}\quad(V_{BE1}\ll V_{CC}).
$$

在最优点，$R_1$ 流过 $I_{IN}=(V_{CC}-V_{BE1})I_{OUT}/V_T$ 时压降为 $V_{CC}-V_{BE1}$，两者中的 $V_{CC}-V_{BE1}$ 恰好抵消，使 $R_1$ 等于 $V_T/I_{OUT}$，即输出晶体管 $Q_2$ 的小信号电阻 $1/g_{m2}$。

### 第 3 步 — $V_{CC}=30\ \mathrm{V}$、$I_{OUT}=5\ \mu\mathrm{A}$ 时的数值

取 $V_T=26\ \mathrm{mV}$ 并忽略 $V_{BE1}\ll V_{CC}$（计算过程保留未舍入中间值）：

$$
R_1=\frac{26\ \mathrm{mV}}{5\ \mu\mathrm{A}}=5.2\ \mathrm{k\Omega},\qquad
R_2=(5.2\ \mathrm{k\Omega})\ln\frac{30\ \mathrm{V}}{26\ \mathrm{mV}}\approx (5.2\ \mathrm{k\Omega})\ln(1153.85)\approx (5.2\ \mathrm{k\Omega})(7.051)\approx 36.7\ \mathrm{k\Omega},
$$

$$
I_{IN}=\frac{(30\ \mathrm{V})(5\ \mu\mathrm{A})}{26\ \mathrm{mV}}\approx 5.77\ \mathrm{mA}\quad(\approx 5.8\ \mathrm{mA}).
$$

最小总电阻为 $R_1+R_2\approx 41.9\ \mathrm{k\Omega}$（$\approx 42\ \mathrm{k\Omega}$）。若保留 $V_{BE1}=0.7\ \mathrm{V}$，则 $(V_{CC}-V_{BE1})/V_T\approx 1126.92$，$R_2\approx 36.5\ \mathrm{k\Omega}$，$I_{IN}\approx 5.63\ \mathrm{mA}$（$\approx 5.6\ \mathrm{mA}$），$R_1+R_2\approx 41.7\ \mathrm{k\Omega}$，$R_1=5.2\ \mathrm{k\Omega}$ 不变。

### 第 4 步 — 是否实用

这些数值不实用。参考支路约吸收 $5.6\text{–}5.8\ \mathrm{mA}$，是 $5\ \mu\mathrm{A}$ 输出的 $1000$ 多倍，功耗为 $V_{CC}I_{IN}\approx (30\ \mathrm{V})(5.77\ \mathrm{mA})\approx 0.173\ \mathrm{W}$（$\approx 0.17\ \mathrm{W}$；保留 $V_{BE1}=0.7\ \mathrm{V}$ 时约 $0.169\ \mathrm{W}$），几乎全部消耗在 $R_1$ 上。Widlar 电流源的意义恰恰在于不用大电阻、不耗大静态功率就能产生小电流。而且节省的电阻也不多：取 $R_1=30\ \mathrm{k\Omega}$、$V_{BE1}=0.7\ \mathrm{V}$ 时，$I_{IN}\approx 0.977\ \mathrm{mA}$（$\approx 1\ \mathrm{mA}$）、$R_2\approx 27.4\ \mathrm{k\Omega}$（总电阻约 $57.4\ \mathrm{k\Omega}$），只多用约 $15.7\ \mathrm{k\Omega}$ 电阻，功耗却降到约 $0.029\ \mathrm{W}$（大约六分之一）。实际设计中，$I_{IN}$ 按功耗或面积预算选取，远低于这一总电阻最小的“最优”值。
