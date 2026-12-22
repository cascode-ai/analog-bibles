# 详细解答 - G064

### 1. 建立直流偏置方程

栅极电压为 $3\ \mathrm V+v_i$，漏极接 $5\ \mathrm V$ 电源。源极是输出节点，$R$ 和理想 $200\ \mu\mathrm A$ 电流沉均从该节点向地抽取电流。衬底接地，因此直流时 $V_{GS}=3\ \mathrm V-V_O$，$V_{SB}=V_O$。

漏极电流经源极流入输出节点。对该节点应用基尔霍夫电流定律（KCL），得到
$$
I_D=200\ \mu\mathrm A+\frac{V_O}{R}.
$$

令 $\beta=\mu_n C_{ox}(W/L)=(90\ \mu\mathrm{A/V^2})(10)=900\ \mu\mathrm{A/V^2}$，并用 $V_{OV}=V_{GS}-V_t$ 表示过驱动电压。先假设 NMOS 导通并处于饱和区，即 $V_{OV}>0$ 且 $V_{DS}\ge V_{OV}$。在 $\lambda=0$ 时，饱和区平方律和体效应关系为
$$
I_D=\frac{\beta}{2}V_{OV}^2,\qquad
V_t(V_O)=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\right).
$$
对 $V_{OV}$ 取正平方根，再利用 $V_{GS}=3\ \mathrm V-V_O$，得到
$$
V_O=3\ \mathrm V - V_t(V_O)-\sqrt{\frac{2(200\ \mu\mathrm A+V_O/R)}{\beta}}.
$$
阈值和过驱动电压均随 $V_O$ 变化，因此先用此方程求直流工作点，再计算增益。

### 2. 求出 $V_O$ 并校验工作区

从试算值 $1.500\ \mathrm V$ 开始。每次将当前估计值代入偏置方程右侧，得到下一次估计值。第一轮计算为
$$
\begin{aligned}
I_D&=200\ \mu\mathrm A+\frac{1.500\ \mathrm V}{100\ \mathrm{k\Omega}}
=215.00\ \mu\mathrm A,\\
V_t&=0.7\ \mathrm V+(0.19\ \mathrm{V^{1/2}})
\left(\sqrt{0.61\ \mathrm V+1.500\ \mathrm V}-\sqrt{0.61\ \mathrm V}\right)
\approx0.82760\ \mathrm V,\\
V_{OV}&=\sqrt{\frac{2(215.00\ \mu\mathrm A)}{900\ \mu\mathrm{A/V^2}}}
\approx 0.69121\ \mathrm V.
\end{aligned}
$$
下一次估计值为 $3\ \mathrm V-0.82760\ \mathrm V-0.69121\ \mathrm V\approx1.48119\ \mathrm V$。再迭代三轮，依次得到 $1.48272\ \mathrm V$、$1.48260\ \mathrm V$ 和 $1.48261\ \mathrm V$。将 $V_O\approx1.48261\ \mathrm V$ 代回同样的电流和电压关系，得到 $I_D\approx214.83\ \mu\mathrm A$、$V_t\approx0.82646\ \mathrm V$ 和 $V_{OV}\approx0.69094\ \mathrm V$。漏极电流中有 $V_O/R\approx14.83\ \mu\mathrm A$ 流经电阻。

过驱动电压为正，故 NMOS 导通。漏源电压为 $V_{DS}=5\ \mathrm V-V_O\approx3.5174\ \mathrm V$，大于 $V_{OV}$，符合饱和区条件。

### 3. 在直流工作点将漏极电流线性化

固定 $V_{SB}$，对平方律中的 $V_{GS}$ 求导，得到栅极跨导
$$
g_m=\beta V_{OV}=\sqrt{2\beta I_D}
\approx(900\ \mu\mathrm{A/V^2})(0.69094\ \mathrm V)=621.84\ \mu\mathrm S.
$$
固定 $V_{GS}$ 时，$V_{SB}$ 升高会使 $V_t$ 升高、$I_D$ 减小。由于 $V_{BS}=-V_{SB}$，小信号漏极电流中 $v_{bs}$ 的系数为正。阈值对 $V_{SB}$ 的变化率及由此得到的衬底跨导为
$$
\begin{aligned}
\frac{\partial V_t}{\partial V_{SB}}
&=\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}
=\frac{0.19\ \mathrm{V^{1/2}}}{2\sqrt{0.61\ \mathrm V+1.48261\ \mathrm V}}
\approx0.06567,\\
g_{mb}
&=\frac{\partial I_D}{\partial V_{BS}}
=g_m\frac{\partial V_t}{\partial V_{SB}}
\approx40.84\ \mu\mathrm S.
\end{aligned}
$$

### 4. 用小信号 KCL 方程求增益

理想电流沉的小信号电流为零，且 $\lambda=0$ 时晶体管的输出电导为零。因此，晶体管流入源极节点的小信号电流经 $R$ 流出。栅极信号为 $v_i$，源极信号为 $v_o$，衬底接地。将 $v_{gs}=v_i-v_o$ 和 $v_{bs}=-v_o$ 代入源极节点方程，得到
$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R}
\quad\Longrightarrow\quad
g_m v_i=\left(g_m+g_{mb}+\frac{1}{R}\right)v_o.
$$
衬底跨导和负载电导都使分母增大，因而增益小于 1。取 $1/R=10.00\ \mu\mathrm S$，得到
$$
\frac{v_o}{v_i}
=\frac{g_m}{g_m+g_{mb}+1/R}
\approx\frac{621.84\ \mu\mathrm S}{(621.84+40.84+10.00)\ \mu\mathrm S}
\approx0.924.
$$
直流输出电压为 $V_O\approx1.48\ \mathrm V$，小信号增益为 $v_o/v_i\approx0.924$。
