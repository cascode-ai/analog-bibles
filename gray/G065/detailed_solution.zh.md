# 详细解答 — G065

### 1. 建立直流偏置方程

图 1 中，漏极接 $5\ \mathrm V$ 电源，栅极由 $3\ \mathrm V$ 直流电压偏置，并叠加输入信号 $v_i$。源极是输出节点。$200\ \mu\mathrm A$ 理想电流源的箭头从输出节点指向地，$R=10\ \mathrm{k\Omega}$ 接在同一对节点之间。按题设，衬底接地。

直流时，$V_{SB}=V_O$，$V_{GS}=3\ \mathrm V-V_O$。漏极电流流入源极节点，为两个并联支路供给电流。由基尔霍夫电流定律（KCL）得

$$
I_D=200\ \mu\mathrm A+\frac{V_O}{R}.
$$

先假定器件处于饱和区，求解后再验证。定义 $\beta=\mu_n C_{ox}(W/L)=900\ \mu\mathrm{A/V^2}$ 和过驱动电压 $V_{\mathrm{OV}}=V_{GS}-V_t$。题给器件模型为

$$
I_D=\frac{\beta}{2}V_{\mathrm{OV}}^2,\qquad
V_t(V_O)=V_{t0}+\gamma\bigl(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\bigr).
$$

晶体管需要导通以供给负载电流，因此取正根 $V_{\mathrm{OV}}=\sqrt{2I_D/\beta}$。再用 $V_O=3\ \mathrm V-V_t-V_{\mathrm{OV}}$，得到仅含 $V_O$ 的方程。

$$
V_O=3\ \mathrm V-V_t(V_O)
-\sqrt{\frac{2}{\beta}\left(200\ \mu\mathrm A+\frac{V_O}{R}\right)}.
$$

### 2. 求直流偏置并验证饱和区

将 $V_O$ 的试值代入方程右侧，得到下一次估计。取试值 $1.30\ \mathrm V$，由支路电流得 $I_D=200\ \mu\mathrm A+1.30\ \mathrm V/(10\ \mathrm{k\Omega})=330\ \mu\mathrm A$。这一轮的阈值和过驱动电压为

$$
\begin{aligned}
V_t&=0.7\ \mathrm V+
(0.19\ \mathrm{V^{1/2}})
\bigl(\sqrt{0.61\ \mathrm V+1.30\ \mathrm V}-\sqrt{0.61\ \mathrm V}\bigr)
\approx 0.8142\ \mathrm V,\\
V_{\mathrm{OV}}&=\sqrt{\frac{2(330\ \mu\mathrm A)}{900\ \mu\mathrm{A/V^2}}}
\approx 0.8563\ \mathrm V.
\end{aligned}
$$

下一次估计为 $3\ \mathrm V-0.8142\ \mathrm V-0.8563\ \mathrm V=1.3295\ \mathrm V$。保留中间值的精度继续迭代，依次得 $1.3236$、$1.3248$ 和 $1.3246\ \mathrm V$，收敛到 $V_O\approx 1.32459\ \mathrm V$。将此电压代入前述方程，得 $I_D\approx 332.46\ \mu\mathrm A$（其中 $132.46\ \mu\mathrm A$ 流过 $R$）、$V_t\approx 0.8159\ \mathrm V$ 以及 $V_{\mathrm{OV}}\approx 0.8595\ \mathrm V$。

由于 $V_{\mathrm{OV}}>0$，器件导通。漏源电压为 $V_{DS}=5\ \mathrm V-V_O\approx 3.675\ \mathrm V$。由于 $V_{DS}\ge V_{\mathrm{OV}}$，所得偏置确实适用饱和区模型。

### 3. 在偏置点将漏极电流线性化

固定衬底偏置，对平方律关于 $V_{GS}$ 求导，得到

$$
g_m=\beta V_{\mathrm{OV}}=\sqrt{2\beta I_D}
\approx \sqrt{2(900\ \mu\mathrm{A/V^2})(332.46\ \mu\mathrm A)}
\approx 0.7736\ \mathrm{mS}.
$$

体跨导 $g_{mb}$ 是固定 $V_{GS}$ 时 $I_D$ 对 $V_{BS}$ 的导数。利用 $V_{BS}=-V_{SB}$ 和阈值公式求导，得到

$$
\begin{aligned}
g_{mb}&=g_m\frac{dV_t}{dV_{SB}}
=g_m\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}\\
&\approx (0.7736\ \mathrm{mS})
\frac{0.19\ \mathrm{V^{1/2}}}{2\sqrt{0.61\ \mathrm V+1.32459\ \mathrm V}}
\approx 0.05284\ \mathrm{mS}.
\end{aligned}
$$

### 4. 求小信号增益

直流电压源和衬底均为小信号地。理想电流源的增量电流为零，且 $\lambda=0$ 时小信号模型中的漏源输出电导为零。电阻支路流向地的增量电流为 $v_o/R$。

小信号控制电压为 $v_{gs}=v_i-v_o$ 和 $v_{bs}=-v_o$。令晶体管流入源极节点的增量电流等于电阻电流，得到

$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R}
\quad\Rightarrow\quad
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}+1/R}.
$$

代入 $1/R=0.1000\ \mathrm{mS}$，得

$$
\frac{v_o}{v_i}\approx
\frac{0.7736\ \mathrm{mS}}
{0.7736\ \mathrm{mS}+0.05284\ \mathrm{mS}+0.1000\ \mathrm{mS}}
=+0.835\ \mathrm{V/V}.
$$

直流输出电压为 $V_O\approx 1.325\ \mathrm V$。
