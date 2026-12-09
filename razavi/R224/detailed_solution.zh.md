# 详细步骤 - R224

**思路：** 取 $v_X-v_Y$ 为差分输出。CMRR 是差模增益 $A_{DM}$ 与共模到差模增益 $A_{CM-DM}$ 的幅值之比。先确定阈值失配是否改变负载的小信号电阻。

### 第 1 步 — 偏置电流、输入跨导和尾管电阻

把公共源极节点记为 P。先对 $M_1$–$M_4$ 采用 $\lambda=\gamma=0$ 的饱和区平方律模型，并保留尾电流 NMOS 的输出电阻。在共模偏置下，匹配的两只输入管具有相同的 $V_{GS}$ 和漏极电流。由 P 点的基尔霍夫电流定律（KCL），两管电流之和为 $I_{SS}$，每只 PMOS 的电流等于其下方输入管的电流。

$$I_{D1}=I_{D2}=I_{D3}=I_{D4}=\frac{I_{SS}}{2}=0.25\ \mathrm{mA}.$$

由表 2.1，栅氧化层厚度为 $t_{ox}=9\ \mathrm{nm}$。取 $\epsilon_{ox}=3.9\epsilon_0$，得 $C_{ox}=\epsilon_{ox}/t_{ox}\simeq3.84\times10^{-3}\ \mathrm{F/m^2}$。将迁移率 $350$ 和 $100\ \mathrm{cm^2/(V\,s)}$ 换算为 $0.035$ 和 $0.010\ \mathrm{m^2/(V\,s)}$，分别乘以 $C_{ox}$，得 $\mu_n C_{ox}\simeq134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\simeq38.4\ \mu\mathrm{A/V^2}$。

饱和区平方律模型给出 $I_D=\tfrac12\mu C_{ox}(W/L)V_{ov}^2$ 和 $g_m=2I_D/V_{ov}=\sqrt{2\mu C_{ox}(W/L)I_D}$，其中 $V_{ov}$ 为正的过驱动电压，$I_D$ 为漏极电流的幅值。由 $(W/L)_{1,2}=100$ 得

$$g_{m1}=g_{m2}=g_m=\sqrt{2(134\ \mu\mathrm{A/V^2})(100)(0.25\ \mathrm{mA})}\simeq2.588\ \mathrm{mS}.$$

尾电流 NMOS 保留沟道长度调制，其小信号输出电阻为

$$R_{SS}\simeq\frac{1}{\lambda I_{SS}}=\frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})}=20\ \mathrm{k}\Omega.$$

### 第 2 步 — 负载电阻和直流失调

二极管连接使每只 PMOS 的栅极与漏极相连。对导通的负载管，$V_{SD}=V_{SG}\ge V_{SG}-|V_{TH}|$，满足饱和区条件。由第 1 步的平方律模型和 $(W/L)_{3,4}=20$，求得过驱动电压

$$V_{ov3}=V_{ov4}
=\sqrt{\frac{2I_{D3}}{\mu_p C_{ox}(W/L)_{3,4}}}
=\sqrt{\frac{2(0.25\ \mathrm{mA})}{(38.4\ \mu\mathrm{A/V^2})(20)}}
\simeq0.807\ \mathrm{V}.$$

由 $V_{SG}=|V_{TH}|+V_{ov}$，且两管的源极均接 $V_{DD}$，可得直流差分输出

$$V_X-V_Y=-(V_{SG3}-V_{SG4})=-(|V_{TH3}|-|V_{TH4}|),\qquad |V_X-V_Y|=1\ \mathrm{mV}.$$

例如，若 $|V_{TH3}|$ 较大，则 X 点比 Y 点低 1 mV。两只负载管的电流和过驱动电压相等，因此跨导为

$$g_{m3}=g_{m4}=\frac{2I_{D3}}{V_{ov3}}\simeq\frac{2(0.25\ \mathrm{mA})}{0.807\ \mathrm{V}}\simeq0.620\ \mathrm{mS}.$$

两管的源极为交流地，漏极电压增量 $v$ 使 $M_j$（$j=3,4$）的电流幅值改变 $-g_{mj}v$，因为 $v_{sg}=-v$。所以从 X、Y 两点看进去的小信号负载电阻为 $1/g_{m3}=1/g_{m4}\simeq1.61\ \mathrm{k}\Omega$。

### 第 3 步 — 共模到差模增益

两只输入管的栅极均施加 $v_{CM}$。每条支路的电流增量均为 $i=g_m(v_{CM}-v_P)$，方向取沿输入管向下。尾支路的电流增量为 $v_P/R_{SS}$，因此对 P 点列 KCL 得

$$2g_m(v_{CM}-v_P)=\frac{v_P}{R_{SS}}
\quad\Longrightarrow\quad
v_P=\frac{2g_m R_{SS}}{1+2g_m R_{SS}}v_{CM},\qquad
\frac{i}{v_{CM}}=\frac{g_m}{1+2g_m R_{SS}}.$$

<!-- diagram: diagram-01.cir -->

用第 1 步的 $g_m$ 和 $R_{SS}$ 得 $i/v_{CM}\simeq24.8\ \mu\mathrm{S}$。在 X、Y 两点分别列 KCL，得到 $v_X=-i/g_{m3}$、$v_Y=-i/g_{m4}$，两路输出均约为 $-0.040v_{CM}$。相减得到

$$A_{CM-DM}=\frac{v_X-v_Y}{v_{CM}}=-\frac{g_m}{1+2g_m R_{SS}}\left(\frac{1}{g_{m3}}-\frac{1}{g_{m4}}\right)=0.$$

### 第 4 步 — 差模增益和 CMRR

对差分输入 $v_{in}$，在 $M_1$、$M_2$ 的栅极分别施加 $+v_{in}/2$ 和 $-v_{in}/2$。两条支路的电流增量之和为 $-2g_mv_P$，因此由 KCL 得 $-2g_mv_P=v_P/R_{SS}$，故 $v_P=0$。两条支路的电流增量分别为 $+g_mv_{in}/2$ 和 $-g_mv_{in}/2$。利用第 3 步的负载关系，得到差模增益

$$A_{DM}=\frac{v_X-v_Y}{v_{in}}
=-\frac{g_m}{2}\left(\frac{1}{g_{m3}}+\frac{1}{g_{m4}}\right)
=-\frac{g_m}{g_{m3}}\simeq-\frac{2.588\ \mathrm{mS}}{0.620\ \mathrm{mS}}\simeq-4.18\ \mathrm{V/V}.$$

差模增益非零且共模到差模增益为零，所以在这个近似下 $\mathrm{CMRR}=\infty$。若只恢复输入对管的体效应，两支路的共模电流增量仍相等，输出增量相减仍为零。

### 第 5 步 — 使用表 2.1 计算有限 CMRR

计入沟道长度调制时，负载产生的直流失调使匹配的两只输入管具有不同的 $V_{DS}$，两管电流因此略有差别。两只 PMOS 的小信号电导也可以不同。取 $V_{DD}=3\ \mathrm{V}$，选取 $V_{in,CM}=1.5\ \mathrm{V}$ 作为示例偏置，并取两只 PMOS 的阈值幅值分别为 $0.8005$ 和 $0.7995\ \mathrm{V}$。

使用 Level 1 饱和区电流幅值 $I_D=\tfrac12\mu C_{ox}(W/L)V_{ov}^2(1+\lambda V_{DS}^{*})$，其中 $V_{DS}^{*}$ 对 NMOS 为 $V_{DS}$，对 PMOS 为 $V_{SD}$。输入 NMOS 对管衬底接地，取 $V_{THn}=0.7\ \mathrm{V}+\gamma_n(\sqrt{\phi_n+V_P}-\sqrt{\phi_n})$，其中 $\phi_n=0.9\ \mathrm{V}$、$\gamma_n=0.45\ \mathrm{V^{1/2}}$。PMOS 的衬底和源极均接 $V_{DD}$，所以其体偏置为零。令 X、Y 各支路中的 NMOS 和 PMOS 电流相等，并令两支路电流之和为 $I_{SS}$，由此确定尾管的直流偏置。解得 $V_P\simeq0.509\ \mathrm{V}$、$V_X\simeq1.49198\ \mathrm{V}$、$V_Y\simeq1.49290\ \mathrm{V}$。因此 $V_X-V_Y\simeq-0.920\ \mathrm{mV}$，$I_{D1}-I_{D2}\simeq-20.9\ \mathrm{nA}$。输入对管的 $V_{DS}\simeq0.98\ \mathrm{V}>V_{ov}\simeq0.184\ \mathrm{V}$，尾管的 $V_{DS}\simeq0.509\ \mathrm{V}>V_{ov}\simeq0.266\ \mathrm{V}$。

在该工作点，记输入管 $i$ 的输出电导为 $g_{on,i}$，相应二极管连接 PMOS 的负载电导为 $g_{L,i}=g_m+g_o$。由电流模型得 $g_o=\lambda I_D/(1+\lambda V_{DS}^{*})$、$g_m=2I_D/V_{ov}$，输入管的体跨导为 $g_{mb,i}=g_{m,i}\gamma_n/(2\sqrt{\phi_n+V_P})$。对支路 $i=1,2$，用 $v_i$ 表示输出增量（$v_X$ 或 $v_Y$）。令输入管和负载的电流增量相等，并对 P 点列 KCL，得
$$
\begin{aligned}
(g_{L,i}+g_{on,i})v_i
&=-g_{m,i}v_{in,i}+(g_{m,i}+g_{mb,i}+g_{on,i})v_P,\\
g_{o,SS}v_P&=-g_{L,1}v_X-g_{L,2}v_Y .
\end{aligned}
$$
尾管栅偏置在小信号下固定，因此 $g_{o,SS}=\lambda_n I_{SS}/(1+\lambda_n V_P)\simeq47.6\ \mu\mathrm{S}$。将第一式解出的 $v_i$ 代入 P 点方程，先求 $v_P$，再求两路输出。分别代入栅极增量 $(1,1)v_{CM}$ 和 $(1/2,-1/2)v_{in}$，得 $A_{CM-DM}\simeq4.68\times10^{-6}$、$A_{DM}\simeq-3.54\ \mathrm{V/V}$。所以在示例偏置下，$\mathrm{CMRR}\simeq7.6\times10^5$，即 $117.6\ \mathrm{dB}$。若要得到唯一的有限值，还需给定输入共模直流电压。

**常见错误：** 把固定 $V_{SG}$ 时的跨导失配公式套到 PMOS 负载上。第 2 步的偏置条件决定了两只负载管的电流，阈值差体现在 $V_{SG}$ 的直流值上。计入沟道长度调制时，应同时求得两支路的电流和输出电压，再求负载电导。
