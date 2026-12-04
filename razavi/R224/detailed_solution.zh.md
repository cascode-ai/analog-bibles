# 详细步骤 - R224

**思路：** 取 $v_X-v_Y$ 为差分输出。CMRR 是差模增益 $A_{DM}$ 与共模到差模增益 $A_{CM-DM}$ 的幅值之比。先确定阈值失配是否改变负载的小信号电阻。

### 第 1 步 — 偏置电流、输入跨导和尾管电阻

把公共源极节点记为 P。在共模偏置下，匹配的 $M_1$、$M_2$ 具有相同的 $V_{GS}$。两管均在饱和区，且忽略沟道长度调制和体效应，所以两管的电流相等。由 P 点的基尔霍夫电流定律（KCL），两管电流之和为 $I_{SS}$，每只 PMOS 的电流等于其下方输入管的电流。

$$I_{D1}=I_{D2}=I_{D3}=I_{D4}=\frac{I_{SS}}{2}=0.25\ \mathrm{mA}.$$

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

差模增益非零且共模到差模增益为零，所以题设模型下的 CMRR 为无穷大。若计入输入管的沟道长度调制或负载的 $\mu_pC_{ox}(W/L)$ 失配等效应，题给数据无法定量求出有限的 CMRR。

**常见错误：** 把固定 $V_{SG}$ 时的跨导失配公式套到 PMOS 负载上。共模偏置下，两条支路给定的负载电流相等，因此阈值差体现在 $V_{SG}$ 的直流值上，负载跨导仍然相等。
