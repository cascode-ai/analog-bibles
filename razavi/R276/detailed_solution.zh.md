# 详细解答 - R276

### 节点方程与启动模型

电容跨接 X、Y，X 为正端，初始 $v_C=V_X-V_Y=V_{DD}$。设 $i_C=C_1\,dv_C/dt$，方向由 X 至 Y。$I_1,I_2$ 分别为从 X、Y 流入公共源节点 P 的带符号 NMOS 电流，$J_3,J_4$ 是流入 X、Y 的 PMOS 电流。取理想尾电流源、同型器件匹配，且只计 $C_1$ 储能，则

$$J_3=I_1+i_C,\qquad J_4+i_C=I_2,\qquad I_1+I_2=I_{SS}.$$

于是无体结电流模型满足 $J_3+J_4=I_{SS}$。只要 $V_Y\le V_X+|V_{Tp}|$，$M_4$ 就处于饱和区。令 $U=V_{DD}-V_X-|V_{Tp}|>0$，由两只 PMOS 的电流得

$$I_{SS}=\frac{\beta_p U^2}{2}\{2+\lambda_p[2(V_{DD}-V_X)+v_C]\}.$$

忽略沟道长度调制时，这条支路的 X 电压固定。计入有限的 $\lambda_p$ 后，在同一 X 电平下，初始的正 $v_C$ 会增大 $J_4$，故满足总电流所需的 X 稍高。随着 $v_C$ 降低，X 略降。

### 反向导通、线性区和饱和区

从初始电容约束得 $V_Y=V_X-V_{DD}$。在无体结电流示例中，Y 低于 P，故 $I_2<0$。此时 $M_2$ 较低电位的沟道端充当源极。初始放电由 $J_4$ 和 $M_2$ 的反向导通共同决定。模型中的准确斜率为

$$\frac{dV_Y}{dt}=\frac{dV_X}{dt}-\frac{i_C}{C_1}
=\frac{dV_X}{dt}+\frac{J_4-I_2}{C_1}.$$

当 $V_Y=V_P$ 时，$M_2$ 电流改变方向。在 $V_P<V_Y<1.5\ \mathrm V-V_{Tn}(V_P)$ 时，$M_2$ 正向在线性区工作。到达上边界时进入饱和，分段电流定律在边界连续。示例中的 $M_1$ 保持饱和。

实际电路中，Y 低于地电位时接地的 NMOS 衬底可能注入电流，从而改变节点方程。启动电平和钳位时刻需由结特性、预充和寄生电容确定。图中的负初值和反向导通段由无体结电流的沟道模型给出。

### 稳态附近

设 $g_{o2},g_{o4}$ 为平衡且各管饱和时的局部输出电导。同型器件匹配且栅压相同，一阶电流差为 $I_1-I_2=g_{o2}v_C$、$J_4-J_3=g_{o4}v_C$。由 $J_3=I_1+i_C$ 减去 $J_4+i_C=I_2$ 得 $2i_C=(J_3-J_4)-(I_1-I_2)$，从而

$$i_C=-\frac{g_{o2}+g_{o4}}{2}v_C,\qquad
\tau=\frac{2C_1}{g_{o2}+g_{o4}}=2C_1(r_{O2}\parallel r_{O4}).$$

有限输出电导使 $v_C$ 回到零。取平方律的 $\lambda=0$ 极限，$M_2$ 趋于饱和时电容失去充放电驱动。计入有限 $\lambda$ 时，Y 的总升幅为 $V_{DD}+V_X(\infty)-V_X(0^+)$。

### 复算波形

由表 2.1 的 $t_{ox}=9\times10^{-9}$ m 得 $C_{ox}=\varepsilon_{ox}/t_{ox}=(3.9\times8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm m)\approx3.84\times10^{-3}\ \mathrm{F/m^2}$，结合 $\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$、$\mu_p=100\ \mathrm{cm^2/(V\cdot s)}$ 得教材常用折算值 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$。取 $V_{DD}=3$ V、$I_{SS}=200$ µA、$C_1=1$ pF、$\lambda_n=0.1\ \mathrm V^{-1}$、$\lambda_p=0.2\ \mathrm V^{-1}$，并设示例 NMOS、PMOS 的宽长比分别为 $(W/L)_{1,2}=20$、$(W/L)_{3,4}=40$，则 $\beta_n=\mu_n C_{ox}(W/L)_{1,2}=2.68$ mA/V²、$\beta_p=\mu_p C_{ox}(W/L)_{3,4}=1.536$ mA/V²。取 $|V_{Tp}|=0.8$ V，源电位 $s\ge0$ 时采用 $V_{Tn}(s)=0.7+0.45[\sqrt{0.9+s}-\sqrt{0.9}]$，单位为 V。源电位为负时，此仅含沟道电流的示例采用零体偏阈值。过驱动 $u>0$ 时，线性区用 $\beta(ud-d^2/2)(1+\lambda d)$，饱和区用 $\beta u^2(1+\lambda d)/2$，其中 $d$ 为沟道两端电压幅值。截止电流取零，并为 $M_2$ 指定相应电流方向。

每给定一个 $v_C$，先由 PMOS 电流之和解出 X，令 $V_Y=V_X-v_C$，由尾节点方程确定 P，再积分 $C_1\,dv_C/dt=I_2-J_4$。初始 $(V_X,V_Y,V_P)=(1.907,-1.093,-0.509)$ V。2.63 ns 时 Y 与 P 相交于 0.362 V。13.76 ns 时 Y 在 0.705 V 到达饱和边界。50 ns 时 $V_Y\simeq1.122$ V。两电压均趋于 1.874 V（对应 $V_P\simeq0.449$ V），Y 共上升约 2.967 V。在平衡偏置点（$I_{D2}=J_4=I_{SS}/2=100$ µA，$d_2=V_X-V_P\simeq1.425$ V，$d_4=V_{DD}-V_Y\simeq1.126$ V），由饱和电流对 $d$ 求导得 $r_O=(1+\lambda d)/(\lambda I_D)$，算出 $r_{O2}\simeq114.25$ kΩ、$r_{O4}\simeq61.26$ kΩ，末段时间常数 $\tau=2C_1(r_{O2}\parallel r_{O4})\simeq79.8$ ns。忽略输出电阻中的 $1+\lambda d$ 因子时，一阶估算 $4C_1/[I_{SS}(\lambda_n+\lambda_p)]\simeq66.7$ ns。

![节点 X 和 Y 的瞬态电压](/q/R276/solution-waveforms.zh.svg)
