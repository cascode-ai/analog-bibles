# 详细步骤 - G089

在 Widlar 电流源中，$R_2$ 承担两个基极–发射极电压之差。先由 $R_1$ 求输入电流，再利用指数律沿基极–发射极回路列 KVL，按 5 µA 确定 $R_2$。$Q_2$ 是带发射极负反馈（emitter degeneration）的晶体管，其基极由二极管连接的 $Q_1$ 的低阻抗驱动，所以它的输出电阻是 $r_{o2}$ 乘以 $1+g_{m2}(R_2\|r_{\pi2})$。

### 第 1 步 — 输入电流

$Q_1$ 为二极管连接且工作在正向放大区，忽略基极电流时 $I_{IN}=(V_{CC}-V_{BE1})/R_1$，其中 $V_{BE1}=V_T\ln(I_{IN}/I_S)$。从 $V_{BE1}^{(0)}=0.7\ \mathrm V$ 开始得

$$
I_{IN}^{(0)}=\frac{30\ \mathrm V-0.7\ \mathrm V}{30\ \mathrm{k\Omega}}=0.9767\ \mathrm{mA},
$$

迭代一次即收敛：

$$
V_{BE1}=(26\ \mathrm{mV})\ln\frac{0.9767\ \mathrm{mA}}{5\times10^{-15}\ \mathrm A}=0.676\ \mathrm V,\qquad
I_{IN}=\frac{30\ \mathrm V-0.676\ \mathrm V}{30\ \mathrm{k\Omega}}=0.9775\ \mathrm{mA}\approx0.977\ \mathrm{mA}.
$$

$V_{BE1}$ 远小于 $V_{CC}$，所以其精确值几乎无关紧要：取 0.7 V 在三位有效数字下也得到 0.977 mA。

### 第 2 步 — 确定 $R_2$

两管基极相连，$Q_1$ 的发射极接地。忽略基极电流及直流厄利效应（因未给出 $V_{CE2}$），从公共基极节点经两个发射极到地列 KVL 得

$$
V_{BE1}=V_{BE2}+I_{OUT}R_2\quad\Rightarrow\quad
R_2=\frac{V_{BE1}-V_{BE2}}{I_{OUT}}=\frac{V_T}{I_{OUT}}\ln\frac{I_{IN}}{I_{OUT}},
$$

其中对两个相同的器件都用了 $V_{BE}=V_T\ln(I_C/I_S)$。数值计算（保留未舍入的 $I_{IN}=0.9775\ \mathrm{mA}$）：

$$
R_2=\frac{26\ \mathrm{mV}}{5\ \mu\mathrm A}\ln\frac{0.9775\ \mathrm{mA}}{5\ \mu\mathrm A}=(5.2\ \mathrm{k\Omega})\ln(195.5)=(5.2\ \mathrm{k\Omega})(5.2755)=27.43\ \mathrm{k\Omega}\approx27.4\ \mathrm{k\Omega}.
$$

计入基极电流（$I_{C1}=(I_{IN}-I_{OUT}/\beta_F)/(1+1/\beta_F)=0.9726\ \mathrm{mA}\approx0.973\ \mathrm{mA}$，$R_2$ 中的发射极电流为 $I_{E2}=I_{OUT}(\beta_F+1)/\beta_F=5.025\ \mu\mathrm A$）得 $27.27\ \mathrm{k\Omega}\approx27.3\ \mathrm{k\Omega}$（仅对 $I_{E2}$ 计入 $(\beta_F+1)/\beta_F$ 得 $27.30\ \mathrm{k\Omega}\approx27.3\ \mathrm{k\Omega}$）。电流缩小 195 倍只需 27.4 kΩ，因为 $R_2$ 上的压降仅为 $V_T\ln(195.5)=137$ mV。

### 第 3 步 — 输出电阻

$Q_2$ 有发射极负反馈电阻 $R_2$，其基极只看到二极管连接的 $Q_1$ 与 $R_1$ 并联的小信号电阻 $R_B=(1/g_{m1})\|r_{\pi1}\|r_{o1}\|R_1\approx1/g_{m1}=26.6\ \Omega\ll r_{\pi2}$，实际上是交流地。在 $r_b=0$、$r_\mu\to\infty$ 且基极交流接地条件下，带发射极负反馈共射级的小信号输出电阻为

$$
R_o=r_{o2}\left[1+g_{m2}\left(R_2\,\|\,r_{\pi2}\right)\right]+\left(R_2\,\|\,r_{\pi2}\right)\approx r_{o2}\left[1+g_{m2}\left(R_2\,\|\,r_{\pi2}\right)\right],
$$

其中 $r_{\pi2}$ 与 $R_2$ 并联是因为一部分测试电流经基极返回，而附加项 $R_2\|r_{\pi2}\ll r_{o2}$ 可忽略（$<0.02\%$）。在 $I_C=I_{OUT}=5\ \mu\mathrm A$ 时：

$$
g_{m2}=\frac{5\ \mu\mathrm A}{26\ \mathrm{mV}}=0.1923\ \mathrm{mA/V},\qquad
r_{\pi2}=\frac{\beta_0}{g_{m2}}=1.04\ \mathrm{M\Omega},\qquad
r_{o2}=\frac{V_A}{I_{OUT}}=\frac{130\ \mathrm V}{5\ \mu\mathrm A}=26\ \mathrm{M\Omega},
$$

$$
R_2\|r_{\pi2}=(27.43\ \mathrm{k\Omega})\|(1.04\ \mathrm{M\Omega})=26.73\ \mathrm{k\Omega},
$$

$$
R_o\approx(26\ \mathrm{M\Omega})\left[1+(0.1923\ \mathrm{mA/V})(26.73\ \mathrm{k\Omega})\right]=(26\ \mathrm{M\Omega})(6.140)=159.6\ \mathrm{M\Omega}\approx160\ \mathrm{M\Omega}.
$$

计入精确基极电阻 $R_B=26.4\ \Omega$ 与附加项 $R_2\|r_{\pi2}$ 后仍为 $159.7\ \mathrm{M\Omega}\approx160\ \mathrm{M\Omega}$；若采用有限 $\beta_F$ 下的 $R_2=27.27\ \mathrm{k\Omega}$ 得 $158.9\ \mathrm{M\Omega}\approx159\ \mathrm{M\Omega}$；忽略 $r_{\pi2}$ 时得 $163.2\ \mathrm{M\Omega}\approx163\ \mathrm{M\Omega}$。由于 $g_{m2}R_2=\ln(I_{IN}/I_{OUT})=5.28\approx5.3$，负反馈使输出电阻比 $r_{o2}$ 提高约 6 倍。
