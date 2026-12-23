# 详细步骤 - A215

求 $v_{OUT}=0$ V 时 M1 的静态电流，计算其小信号参数，再在输入交流接地时求从输出节点看进去的低频小信号电导。

### 第 1 步 — 工作点

在直流条件下，50-pF 负载电容 $C_L$ 视为开路；在 $v_{OUT}=0$ V 时，10-kΩ 负载电阻 $R_L$ 中也无电流。由输出节点的 KCL 可知，M1 的漏极电流等于理想电流沉的电流 $I_Q = 200\ \mu\mathrm A$：

$$
I_{D1}=I_Q+\frac{v_{OUT}}{R_L}=200\ \mu\mathrm A.
$$

其中 $\beta_1=K'_N(W/L)=(110\ \mu\mathrm{A/V^2})(100)=11\ \mathrm{mA/V^2}$。漏极接 $+2.5$ V、源极处于 $0$ V，故 $V_{DS1}=2.5$ V。做一阶偏置估算（略去 $1+\lambda V_{DS1}$）可得过驱动电压（overdrive voltage）$V_{OV1}=\sqrt{2I_{D1}/\beta_1}\approx 0.191$ V（若保留 $1+\lambda V_{DS1}=1.10$，则 $V_{OV1}=\sqrt{2I_{D1}/[\beta_1(1+\lambda V_{DS1})]}=2/11\ \mathrm V\approx 0.182$ V）。两种情况下均有 $V_{DS1}=2.5\ \mathrm V\gg V_{OV1}$，说明 M1 稳健工作在饱和区；且所需输入电压 $v_{IN}=V_{GS1}+v_{OUT}=V_T+V_{OV1}\approx 0.89$ V（保留 $1+\lambda V_{DS1}$ 时为 $0.88$ V）完全位于允许范围 $[-2.5\ \mathrm V,\,+2.5\ \mathrm V]$ 内。

### 第 2 步 — 小信号参数

对饱和区平方律模型 $i_D=\frac{1}{2}K'_N(W/L)(v_{GS}-V_T)^2(1+\lambda v_{DS})$ 求偏导，并采用常规一阶近似（在 $I_{D1}$ 和 $g_{m1}$ 中略去 $\lambda V_{DS1}\ll 1$），得

$$
g_{m1}=\sqrt{2K'_N\frac{W}{L} I_{D1}}=\sqrt{2(110\ \mu\mathrm{A/V^2})(100)(200\ \mu\mathrm A)}=2.098\ \mathrm{mS},
$$

$$
g_{ds1}=\lambda I_{D1}=(0.04\ \mathrm{V^{-1}})(200\ \mu\mathrm A)=8.0\ \mu\mathrm S.
$$

题目忽略体效应（$g_{mbs1}=0$），理想直流电流沉不引入小信号电导。

*（保留 $1+\lambda V_{DS1}$ 的精确校核）* 由于 $\lambda V_{DS1}=(0.04\ \mathrm{V^{-1}})(2.5\ \mathrm V)=0.10$，若在偏置方程中保留 $(1+\lambda V_{DS1})=1.10$ 因子，则

$$
g_{m1}=\sqrt{2K'_N\frac{W}{L}I_{D1}(1+\lambda V_{DS1})}=2.200\ \mathrm{mS},\qquad
g_{ds1}=\frac{\lambda I_{D1}}{1+\lambda V_{DS1}}=7.27\ \mu\mathrm S.
$$

### 第 3 步 — 输出电阻

小信号输出电阻在低频（中频带）下定义，此时 $C_L=50$ pF 视为开路。令 $v_{in}=0$，在输出节点加测试电压 $v_t$。栅极（$v_{in}=0$）与漏极（$+2.5$ V 电源）均处于交流地，因此 $v_{gs1}=-v_t$、$v_{ds1}=-v_t$。仅从 M1 源极看进去（不计 $R_L$），由 KCL 得测试源提供的电流为

$$
i_t=-g_{m1}v_{gs1}-g_{ds1}v_{ds1}=-g_{m1}(-v_t)-g_{ds1}(-v_t)=(g_{m1}+g_{ds1})v_t .
$$

代入常规一阶小信号参数，

$$
R_{out}=\frac{v_t}{i_t}=\frac{1}{g_{m1}+g_{ds1}}=\frac{1}{2.106\ \mathrm{mS}}=475\ \Omega\approx\frac{1}{g_{m1}}=477\ \Omega .
$$

输出电阻主要由 $1/g_{m1}$ 决定；$g_{ds1}$ 仅使其减小不到 0.4%。若把 10-kΩ 负载电阻也计入输出节点，它与 M1 源极电阻并联：

$$
R_{out,\mathrm{total}}=\frac{1}{g_{m1}+g_{ds1}+1/R_L}=\frac{1}{2.206\ \mathrm{mS}}\approx 453\ \Omega,
$$

若略去 $g_{ds1}$ 则为 $1/(g_{m1}+1/R_L)\approx 455\ \Omega$。

若采用第 2 步中保留 $(1+\lambda V_{DS1})=1.10$ 的精确参数（$g_{m1}=2.200$ mS，$g_{ds1}=7.27\ \mu$S），则对应结果为：不计 $R_L$ 时 $R_{out}=1/(g_{m1}+g_{ds1})\approx 453\ \Omega$（$1/g_{m1}\approx 455\ \Omega$），计入 $R_L$ 时 $R_{out,\mathrm{total}}=1/(g_{m1}+g_{ds1}+1/R_L)\approx 433\ \Omega$（不计 $g_{ds1}$ 时 $\approx 435\ \Omega$）。
