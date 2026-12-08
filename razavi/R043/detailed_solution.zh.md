# 详细步骤 - R043

**思路：** 由饱和沟道与栅极交叠求栅电容，由折叠扩散区的面积与周长求结电容，再由短路电流增益求 $f_T$。

### 有效沟道长度与栅电容

主计算取 $L=0.50\,\mu\mathrm m$ 为绘制长度。由表 2.1，源、漏两端各自的侧向扩散长度均为 $L_D=0.08\,\mu\mathrm m$。

$$L_{\mathrm{eff}}=L-2L_D=(0.50-2\times 0.08)\,\mu\mathrm m=0.34\,\mu\mathrm m.$$

用栅氧厚度 $t_{ox}=9\,\mathrm{nm}$ 和二氧化硅介电常数 $\epsilon_{ox}$ 求单位面积栅氧电容。

$$C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=\frac{3.9(8.854\times10^{-12}\,\mathrm{F/m})}{9\times10^{-9}\,\mathrm m}\approx3.84\,\mathrm{fF/\mu m^2}.$$

取 $\mu_n=350\,\mathrm{cm^2/(V\,s)}$，得 $\mu_nC_{ox}\approx134.3\,\mathrm{\mu A/V^2}$。采用源、漏交叠对称的近似，以表中栅漏交叠值作为每侧单位宽度的交叠电容 $C_{\mathrm{ov}}=0.4\,\mathrm{fF/\mu m}$。两个栅指的总宽度为 $W=50\,\mu\mathrm m$，所以每侧的总交叠电容均为 $WC_{\mathrm{ov}}=20.0\,\mathrm{fF}$。

在饱和区，源端向夹断点之前的沟道提供电荷，因此本征沟道对 $C_{GS}$ 的贡献为 $\tfrac23WL_{\mathrm{eff}}C_{ox}$。本模型中栅漏电容来自交叠。反型层屏蔽衬底，忽略栅指末端的边缘电容。代入 $WL_{\mathrm{eff}}C_{ox}\approx65.2\,\mathrm{fF}$ 得

$$\begin{aligned}
C_{GS}&=\tfrac23 WL_{\mathrm{eff}}C_{ox}+WC_{\mathrm{ov}}
       \approx\tfrac23(65.2\,\mathrm{fF})+20.0\,\mathrm{fF}=63.5\,\mathrm{fF},\\
C_{GD}&=WC_{\mathrm{ov}}=20.0\,\mathrm{fF},\\
C_{GB}&\approx 0.
\end{aligned}$$

### 折叠器件的零偏结电容

令 $E=1.5\,\mu\mathrm m$ 为源／漏区的最小横向尺寸。图 2.33(b) 中每个栅指的宽度为 $W/2=25\,\mu\mathrm m$。中间的共用漏区为一个 $25\,\mu\mathrm m\times1.5\,\mu\mathrm m$ 矩形，故 $A_D=WE/2=37.5\,\mu\mathrm m^2$。外侧两个源区的总面积为 $A_S=WE=75\,\mu\mathrm m^2$。

侧壁项只计不靠栅的边。漏区两条长边都临栅，因此 $P_D=2E=3\,\mu\mathrm m$。每个源区计外侧一条长边和两条短边，因此 $P_S=2(W/2+2E)=56\,\mu\mathrm m$。零偏底面电容密度为 $C_j=0.56\,\mathrm{fF/\mu m^2}$，侧壁电容密度由 $0.35\times10^{-11}\,\mathrm{F/m}$ 换算得 $C_{jsw}=0.0035\,\mathrm{fF/\mu m}$。

$$\begin{aligned}
C_{DB0}&=A_DC_j+P_DC_{jsw}=[37.5(0.56)+3(0.0035)]\,\mathrm{fF}=21.0105\,\mathrm{fF},\\
C_{SB0}&=A_SC_j+P_SC_{jsw}=[75(0.56)+56(0.0035)]\,\mathrm{fF}=42.196\,\mathrm{fF}.
\end{aligned}$$

若四边全计，则 $P_D=53\,\mu\mathrm m$、$P_S=106\,\mu\mathrm m$，结电容分别为 $21.2\,\mathrm{fF}$ 和 $42.4\,\mathrm{fF}$，两项变化均小于 0.9%。与未折叠时 $W\times E$ 的漏区相比，共用中间漏区使漏结电容约减半。

### 跨导与特征频率

对一阶饱和电流 $I_D=\tfrac12\mu_nC_{ox}(W/L_{\mathrm{eff}})(V_{GS}-V_{TH})^2$ 按 $V_{GS}$ 求导，在 $I_D=1.00\,\mathrm{mA}$ 时消去过驱动电压。代入 $W/L_{\mathrm{eff}}=50/0.34\approx147.1$ 得

$$g_m=\sqrt{2\,\mu_nC_{ox}(W/L_{\mathrm{eff}})I_D}\approx\sqrt{2(134.3\times10^{-6}\,\mathrm{A/V^2})(147.1)(1.00\times10^{-3}\,\mathrm A)}\approx6.28\,\mathrm{mS}.$$

过驱动为 $2I_D/g_m\approx0.318\,\mathrm V$，即此近似下饱和边界的 $V_{DS}$。

采用特征频率的短路电流增益定义：漏极交流短路时，小信号漏极电流与栅极电流幅值相等时的频率。源极、漏极与衬底接交流地时，$C_{GS}$ 和 $C_{GD}$ 都产生栅极电流，结电容两端的交流电压为零。在角频率 $\omega$ 下，漏极电流取跨导主项，得到

$$i_g=j\omega(C_{GS}+C_{GD})v_{gs},\qquad i_d\approx g_m v_{gs}.$$

令漏极电流与栅极电流的幅值之比等于 1。

$$f_T\approx \frac{g_m}{2\pi(C_{GS}+C_{GD})}\approx\frac{6.28\times10^{-3}\,\mathrm S}{2\pi(83.5\times10^{-15}\,\mathrm F)}\approx12.0\,\mathrm{GHz}.$$

### 两种长度约定的结果与反偏折算

若题给长度就是有效长度，则 $W/L_{\mathrm{eff}}=100$、$WL_{\mathrm{eff}}C_{ox}\approx96.0\,\mathrm{fF}$。因此本征栅源项与 $g_m$ 随长度改变，栅交叠、折叠结的几何和电容模型沿用前述计算。

| 量 | $L_{\mathrm{eff}}=0.34\,\mu\mathrm m$ | $L_{\mathrm{eff}}=0.50\,\mu\mathrm m$ |
| --- | --- | --- |
| $C_{GS}$ | 63.5 fF | 84.0 fF |
| $C_{GD}$ | 20.0 fF | 20.0 fF |
| $C_{GB}$ | $\approx 0$ fF | $\approx 0$ fF |
| $C_{DB0}$ | 21.0 fF | 21.0 fF |
| $C_{SB0}$ | 42.2 fF | 42.2 fF |
| $g_m$ | 6.28 mS | 5.18 mS |
| $f_T$ | $\approx 12.0$ GHz | $\approx 7.94$ GHz |

有直流反偏时，两结分别取 $V_R=V_{DB}$ 或 $V_R=V_{SB}$，以对应结的面积 $A$ 和周长 $P$ 计算。内建电势 $P_B=0.9\,\mathrm V$，底面与侧壁的幂指数分别为 $M_J=0.45$ 和 $M_{JSW}=0.2$。

$$C_J(V_R)=\frac{A\,C_j}{(1+V_R/P_B)^{M_J}}+\frac{P\,C_{jsw}}{(1+V_R/P_B)^{M_{JSW}}}.$$

以上 $f_T$ 为忽略跨导中沟道长度调制的一阶值。给出直流 $V_{DS}$ 时，可在固定 $I_D$ 下由含调制项的平方律求得

$$g_m=\sqrt{2\,\mu_nC_{ox}(W/L_{\mathrm{eff}})I_D(1+\lambda V_{DS})},\qquad\lambda=0.1\,\mathrm{V^{-1}}.$$
