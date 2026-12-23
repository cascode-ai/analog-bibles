# 详细步骤 - G346

先求出裸共射晶体管的小信号参数及其折算到外部基极处的等效输入噪声源 $(v_{i,T}, i_{i,T})$，再将它们经串联的 100-kΩ 电阻折算到靠信号源一侧，并加上该电阻自身的热噪声。随后计算教科书常用简化表达式的数值，并与计入全部五个独立物理噪声源（含 10-kΩ 集电极负载）的精确小信号解核对。

### 第 1 步 — 小信号参数与输入电阻

采用混合-$\pi$ 模型（忽略厄利效应 $r_o \to \infty$、闪烁噪声和电容效应），在 $I_C = 0.5$ mA、$\beta = 100$、$r_b = 100\ \Omega$、$R = 100$ kΩ 和 $kT/q = 26$ mV 下，

$$
g_m=\frac{I_C}{kT/q}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.23\ \mathrm{mS}\ (\approx19.2\ \mathrm{mS}),\qquad
\frac{1}{g_m}=52\ \Omega,\qquad
\frac{1}{2g_m}=26\ \Omega,
$$

$$
r_\pi=\frac{\beta}{g_m}=5.2\ \mathrm{k\Omega},\qquad
I_B=\frac{I_C}{\beta}=5\ \mu\mathrm A.
$$

从 $R$ 靠信号源一侧看入的小信号输入电阻为

$$
R_{\mathrm{in}}=R+r_b+r_\pi=100+0.1+5.2\ \mathrm{k\Omega}=105.3\ \mathrm{k\Omega}>100\ \mathrm{k\Omega},
$$

满足题目所述要求。

### 第 2 步 — 裸晶体管的等效输入噪声源

对单个晶体管（外部基极 $B$ 对接地发射极，暂不计负载 $R_L$），独立物理噪声源包括基区电阻热噪声 $\overline{v_b^2}/\Delta f = 4kTr_b$、基极散粒噪声 $\overline{i_b^2}/\Delta f = 2qI_B$ 和集电极散粒噪声 $\overline{i_c^2}/\Delta f = 2qI_C$。将其折算到外部基极端（求 $v_{i,T}$ 时将 $B$ 对地短路，求 $i_{i,T}$ 时将 $B$ 开路，约定 $v_{i,T}$ 串联于 $B$ 端、$i_{i,T}$ 由地流入 $B$ 端），得精确瞬时关系：

$$
v_{i,T}=v_b-i_b r_b+i_c\left(\frac{1}{g_m}+\frac{r_b}{\beta}\right),\qquad
i_{i,T}=-i_b+\frac{i_c}{\beta}.
$$

对裸晶体管本身，因 $r_b/\beta = 1\ \Omega \ll 1/g_m = 52\ \Omega$、$2qI_B r_b^2 = 1.60\times10^{-20}\ \mathrm{V^2/Hz} \ll 4kTr_b = 1.66\times10^{-18}\ \mathrm{V^2/Hz}$，且 $2qI_C/g_m^2 = 2qI_C(kT/qI_C)^2 = 4kT/(2g_m)$，可得标准谱密度表达式：

$$
\frac{\overline{v_{i,T}^2}}{\Delta f}\approx4kT\left(r_b+\frac{1}{2g_m}\right),\qquad
\frac{\overline{i_{i,T}^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right).
$$

### 第 3 步 — 经串联 100-kΩ 电阻折算

将带串联热噪声电压源 $v_R$（$\overline{v_R^2}/\Delta f = 4kTR$）的电阻 $R = 100$ kΩ 串联在外部基极 $B$ 之前：

- **输入端短路（$R$ 靠信号源一侧接地）：** $v_R$ 与 $v_{i,T}$ 已串联在输入回路中；而 $i_{i,T}$ 与接地的 $R$ 并联，经诺顿-戴维南等效变换后在回路中产生额外串联电压 $i_{i,T}R$。
- **输入端开路（$R$ 靠信号源一侧开路）：** 开路端口无交流电流流过，故 $v_R$ 与 $v_{i,T}$ 不产生基极电流和输出；全部 $i_{i,T}$ 仍流入晶体管基极，因此噪声电流源保持不变。

联立上述精确瞬时关系（暂不计 $R_L$），得

$$
v_i=v_R+v_{i,T}+i_{i,T}R=v_R+v_b-i_b(R+r_b)+i_c\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right),\qquad
i_i=i_{i,T}=-i_b+\frac{i_c}{\beta}.
$$

由于 $v_R$、$v_b$、$i_b$ 与 $i_c$ 互不相关，平方取平均即得不含 $R_L$ 时的精确谱密度：

$$
\frac{\overline{v_i^2}}{\Delta f}=4kT(R+r_b)+2qI_B(R+r_b)^2+2qI_C\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2,\qquad
\frac{\overline{i_i^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right).
$$

若相对占主导的 $2qI_B(R+r_b)^2$ 项略去集电极散粒噪声中较小的 $(R+r_b)/\beta$ 贡献（仅保留 $2qI_C/g_m^2 = 4kT/(2g_m)$），即简化为常用的教科书表达式：

$$
\frac{\overline{v_i^2}}{\Delta f}\approx4kT\left(R+r_b+\frac{1}{2g_m}\right)+2qI_B(R+r_b)^2,\qquad
\frac{\overline{i_i^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right).
$$

由于 $r_b$ 与 $R$ 同样串联在内部基极支路上，两者在 $i_b(R+r_b)$ 中自然合并。同时，$v_i$ 和 $i_i$ 均由同一基极电流散粒噪声 $i_b$ 主导，因此两个等效输入噪声源强相关（精确相关系数 $\rho \approx 0.95$）。

### 第 4 步 — 数值计算（一阶近似表达式）

使用未舍入中间值（$1/2g_m = 26\ \Omega$、$I_B = 5\ \mu\mathrm{A}$、$R+r_b = 100.1$ kΩ）：

$$
\begin{aligned}
4kT\left(R+r_b+\frac{1}{2g_m}\right)&=(1.66\times10^{-20}\ \mathrm{V\cdot C})(100.126\ \mathrm{k\Omega})=1.662\times10^{-15}\ \mathrm{V^2/Hz},\\
2qI_B(R+r_b)^2&=2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A)(100.1\ \mathrm{k\Omega})^2=1.603\times10^{-14}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_i^2}}{\Delta f}&\approx1.769\times10^{-14}\ \mathrm{V^2/Hz}\approx1.77\times10^{-14}\ \mathrm{V^2/Hz}\quad(\approx1.8\times10^{-14}\ \mathrm{V^2/Hz}\text{，或 }0.13\ \mu\mathrm V/\sqrt{\mathrm{Hz}}),\\
\frac{\overline{i_i^2}}{\Delta f}&=2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A+0.05\ \mu\mathrm A)=1.616\times10^{-24}\ \mathrm{A^2/Hz}\approx1.62\times10^{-24}\ \mathrm{A^2/Hz}\quad(\approx1.3\ \mathrm{pA}/\sqrt{\mathrm{Hz}}).
\end{aligned}
$$

流过 $R+r_b$ 的基极散粒噪声约占 $\overline{v_i^2}/\Delta f$ 的 $90\%$，100-kΩ 电阻的热噪声约占 $9\%$；晶体管自身的 $r_b$ 和 $1/(2g_m)$ 项可以忽略。

### 第 5 步 — 完整集电极散粒噪声、负载贡献与精确验证

保留第 3 步中的精确集电极散粒噪声项（它取代而非叠加在 $4kT/(2g_m) = 4.32\times10^{-19}\ \mathrm{V^2/Hz}$ 之上，并自动计入了 $i_c/g_m$ 与 $(i_c/\beta)(R+r_b)$ 之间的相关性），得

$$
2qI_C\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2=2(1.6\times10^{-19}\ \mathrm C)(0.5\ \mathrm{mA})(52\ \Omega+1001\ \Omega)^2=1.774\times10^{-16}\ \mathrm{V^2/Hz}=4kT(10.69\ \mathrm{k\Omega}),
$$

约等于 $4kT(10.7\ \mathrm{k\Omega})$（约占总 $\overline{v_i^2}/\Delta f$ 的 $1.0\%$）。

再计入 10-kΩ 集电极负载电阻的热噪声 $\overline{i_{RL}^2}/\Delta f = 4kT/R_L$。从 $v_s$ 到 $v_o$ 的中频电压增益幅值为

$$
|A_v|=\frac{g_m R_L r_\pi}{R+r_b+r_\pi}=\frac{\beta R_L}{R+r_b+r_\pi}=\frac{100\times10\ \mathrm{k\Omega}}{105.3\ \mathrm{k\Omega}}=9.50,
$$

故负载热噪声折算到短路输入端增加

$$
\frac{4kTR_L}{A_v^2}=\frac{4kT}{R_L}\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2=1.841\times10^{-18}\ \mathrm{V^2/Hz}=4kT(110.9\ \Omega)\approx4kT(111\ \Omega),
$$

仅占 $\overline{v_i^2}/\Delta f$ 的约 $0.01\%$。输入开路时，负载仅向 $\overline{i_i^2}/\Delta f$ 增加 $4kT/(\beta^2 R_L) = 1.66\times10^{-28}\ \mathrm{A^2/Hz}$（约 $0.01\%$）。

将全部独立物理噪声源精确求和，得

$$
\begin{aligned}
\frac{\overline{v_i^2}}{\Delta f}&=4kT(R+r_b)+2qI_B(R+r_b)^2+2qI_C\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2+\frac{4kT}{R_L}\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2\\
&=1.662\times10^{-15}+1.603\times10^{-14}+1.774\times10^{-16}+1.841\times10^{-18}\\
&=1.787\times10^{-14}\ \mathrm{V^2/Hz}\approx1.79\times10^{-14}\ \mathrm{V^2/Hz}\quad(0.134\ \mu\mathrm V/\sqrt{\mathrm{Hz}}),
\end{aligned}
$$

以及 $\overline{i_i^2}/\Delta f = 2q(I_B + I_C/\beta^2) + 4kT/(\beta^2 R_L) = 1.616\times10^{-24}\ \mathrm{A^2/Hz} \approx 1.62\times10^{-24}\ \mathrm{A^2/Hz}$（$1.27\ \mathrm{pA}/\sqrt{\mathrm{Hz}}$）。精确的 $\overline{v_i^2}/\Delta f$ 仅比第 4 步简化表达式高约 $1.0\%$。串联 100-kΩ 电阻虽将输入电阻提高到 100 kΩ 以上，但由于晶体管的基极电流散粒噪声流经该电阻，其均方等效输入噪声电压谱密度 $\overline{v_i^2}/\Delta f$ 约为单独 100-kΩ 电阻热噪声（$4kTR = 1.66\times10^{-15}\ \mathrm{V^2/Hz}$）的 $10.8$ 倍（十倍以上；对应有效值噪声电压密度约增大至 $3.3$ 倍，$0.134$ 对 $0.041\ \mu\mathrm{V}/\sqrt{\mathrm{Hz}}$）。
