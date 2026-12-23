# 详细步骤 - G268

发射极电阻 $R_E$ 流过输出电流，产生电压 $v_f = R_E i_o$ 在基射回路中与输入相减：这是电流串联（串联–串联，局部）反馈。把晶体管（连同输入回路中的 $r_b$ 和 $R_E$ 的负载效应）看作基本跨导放大器 $a$，取 $f=R_E$，应用 $A=a/(1+T)$；输入与输出电阻均乘以 $1+T$。每个结果都用直接的混合 $\pi$ 节点分析（含有限 $r_o$）加以验证。

### 第 1 步 — 小信号参数

$$
g_m=\frac{I_C}{V_T}=\frac{1\ \mathrm{mA}}{26\ \mathrm{mV}}=38.46\ \mathrm{mA/V},\qquad r_\pi=\frac{\beta}{g_m}=3.90\ \mathrm{k\Omega},\qquad r_o=\frac{V_A}{I_C}=80\ \mathrm{k\Omega}.
$$

### 第 2 步 — 基本放大器、反馈系数与环路传输

反馈网络只有 $R_E$，故 $z_{11f}=z_{22f}=z_{12f}=R_E$。基本放大器的输入回路包含 $r_b$、$r_\pi$ 和负载 $z_{11f}=R_E$，因此误差电压 $v_i=v_s-f i_o$ 加在 $r_b+r_\pi+R_E$ 上，而在 $r_\pi$ 上分得的控制电压为 $v_\pi=v_i\,r_\pi/(r_b+r_\pi+R_E)$。集电极接交流地（$z_L\to 0$）且计算 $a$ 时忽略 $r_o$，

$$
a=\frac{g_m}{1+(r_b+R_E)/r_\pi}=\frac{38.46\ \mathrm{mA/V}}{1+400/3900}=34.88\ \mathrm{mA/V}\approx 34.9\ \mathrm{mA/V},\qquad f=R_E=200\ \Omega,
$$

$$
T=af=(34.88\ \mathrm{mA/V})(200\ \Omega)=6.977\approx 6.98.
$$

（若忽略 $(r_b+R_E)/r_\pi$ 负载项，则会得到粗略估算 $g_mR_E=7.69\approx 7.7$。若保留有限的 $r_o=80\ \mathrm{k\Omega}$，受控源 $g_m$ 的精确回归比为 $\mathcal{R}=g_m\dfrac{r_\pi}{r_b+r_\pi}\Big/\!\left(\dfrac{1}{R_E}+\dfrac{1}{r_b+r_\pi}+\dfrac{1}{r_o}\right)=6.960\approx 6.96$，相差不到 $0.25\%$。）

### 第 3 步 — 跨导

使用未舍入的中间值（$a=34.884\ \mathrm{mA/V}$，$1+T=7.977$），

$$
\frac{i_o}{v_s}=\frac{a}{1+T}=\frac{34.88\ \mathrm{mA/V}}{7.977}=4.373\ \mathrm{mA/V}\approx 4.37\ \mathrm{mA/V}.
$$

直接计算：由 $v_s=i_b(r_b+r_\pi)+(\beta+1)i_bR_E$ 和 $i_o=\beta i_b$ 得 $i_o/v_s=\beta/[r_b+r_\pi+(\beta+1)R_E]=150/(34.3\ \mathrm{k\Omega})=4.37\ \mathrm{mA/V}$，即 $1/(228.7\ \Omega)\approx 1/(229\ \Omega)$，接近理想值 $1/R_E=5\ \mathrm{mA/V}$。完整节点分析中保留有限的 $r_o=80\ \mathrm{k\Omega}$ 得 $4.372\ \mathrm{mA/V}$（偏差 $-0.03\%$）。

### 第 4 步 — 输入阻抗

串联求和使计入负载的输入电阻 $R_{ia}=r_b+r_\pi+R_E=4.30\ \mathrm{k\Omega}$ 乘以 $1+T$：

$$
R_{in}=(1+T)(r_b+r_\pi+R_E)=(7.977)(4.30\ \mathrm{k\Omega})=34.3\ \mathrm{k\Omega},
$$

与直接结果 $r_b+r_\pi+(\beta+1)R_E=34.3\ \mathrm{k\Omega}$ 一致（集电极接交流地并保留有限 $r_o=80\ \mathrm{k\Omega}$ 时为 $34.22\ \mathrm{k\Omega}$，相差不到 $0.22\%$）。

### 第 5 步 — 输出阻抗

令 $v_s=0$（基极交流接地），串联采样使基本放大器的集电极电阻（$R_{oa}=r_o+R_E\approx r_o$）乘以 $1+T$：

$$
R_{out}\approx r_o\left(1+\frac{g_mR_E}{1+(r_b+R_E)/r_\pi}\right)=(80\ \mathrm{k\Omega})(7.977)=638.1\ \mathrm{k\Omega}\approx 0.64\ \mathrm{M\Omega}.
$$

精确混合 $\pi$ 节点分析（等价于布莱克曼定理，其中 $R_{out}(g_m{=}0)=r_o+R_E\|(r_b+r_\pi)$、$\mathcal{R}_{sc}=6.960$、$\mathcal{R}_{oc}=0$）给出

$$
R_{out}=R_E\|(r_b+r_\pi)+r_o\left(1+\frac{g_mR_E}{1+(r_b+R_E)/r_\pi}\right)=191\ \Omega+638.1\ \mathrm{k\Omega}=638.3\ \mathrm{k\Omega}\approx 0.64\ \mathrm{M\Omega}.
$$

此处 $R_E\ll r_b+r_\pi$，故 $T\ll \beta$，基极电流决定的上限 $(\beta+1)r_o\approx 12.1\ \mathrm{M\Omega}$ 不构成限制。
