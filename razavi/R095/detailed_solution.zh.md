# 详细解答 - R095

### 器件模型

使用表 2.1 的 $\lambda_n=0.1\,\mathrm{V^{-1}}$、$\lambda_p=0.2\,\mathrm{V^{-1}}$，$V_{DD}=3\,\mathrm V$。

取 $\beta=\mu C_{ox}W/L$。令 $V_{\mathrm{OV}}$ 为过驱动电压，$V_D$ 为漏源电压幅值（NMOS 取 $V_{DS}$，PMOS 取 $V_{SD}$）。Level 1 模型的电流幅值为

$$
I(V_{\mathrm{OV}},V_D)=
\begin{cases}
0 & V_{\mathrm{OV}}\le0,\\
\beta(V_{\mathrm{OV}}V_D-V_D^2/2)(1+\lambda V_D) & 0\le V_D<V_{\mathrm{OV}},\\
\tfrac12\beta V_{\mathrm{OV}}^2(1+\lambda V_D) & V_D\ge V_{\mathrm{OV}}>0.
\end{cases}
$$

### 栅极分压和输出节点 KCL

PMOS 栅极无直流电流。$R_1$ 位于电源和栅极之间，由分压得

$$V_{SD2}=V_{DD}-V_{out},\qquad V_{SG2}=\frac{R_1}{R_1+R_2}V_{SD2}.$$

由于 $V_{SD2}\ge V_{SG2}$，$M_2$ 导通时必然饱和，其过驱动为 $V_{\mathrm{OV},2}=V_{SG2}-|V_{TH2}|$。$M_1$ 的源极和衬底接地，故 $V_{\mathrm{OV},1}=V_{in}-V_{TH1}$、$V_{DS1}=V_{out}$。在输出节点列 KCL 得

$$I_{D1}=\frac{V_{SD2}}{R_1+R_2}+|I_{D2}|.$$

当 $V_{in}\le V_{TH1}=0.7\,\mathrm V$ 时，$M_1$ 截止，输出为 $V_{DD}$。输入超过阈值后，曲线下降。

### 按负载状态求解

$M_2$ 导通前取 $|I_{D2}|=0$。先假定 $M_1$ 饱和，将 $I_{D1}=\tfrac12\beta_1 V_{\mathrm{OV},1}^2(1+\lambda_n V_{out})$ 代入 KCL，解得

$$V_{out}=\frac{V_{DD}-(R_1+R_2)\beta_1 V_{\mathrm{OV},1}^2/2}{1+\lambda_n(R_1+R_2)\beta_1 V_{\mathrm{OV},1}^2/2}.$$

检查 $V_{out}\ge V_{\mathrm{OV},1}$。若不满足，则用线性区电流式求解同一个 KCL 方程。

$M_2$ 刚导通时，$V_{SG2}=|V_{TH2}|$ 且 $|I_{D2}|=0$，因此

$$V_{out,2}=V_{DD}-\left(1+\frac{R_2}{R_1}\right)|V_{TH2}|,\qquad I_{D1}=\frac{|V_{TH2}|}{R_1}.$$

若此时 $M_1$ 饱和，代入其饱和电流式得

$$V_{in,2}=V_{TH1}+\sqrt{\frac{2|V_{TH2}|}{\beta_1 R_1(1+\lambda_n V_{out,2})}}.$$

若 $M_1$ 已处于线性区，用该区电流式求 $V_{in,2}$。若 $V_{out,2}\le0$，或扫描内始终达不到该输出电压，则没有 PMOS 导通区间。将 $V_{out}=V_{\mathrm{OV},1}$ 代入完整的 KCL，求 $M_1$ 工作区边界。两个事件都可能先发生，应检查扫描范围内实际到达的转折点。

对下降段的 KCL 求导，得到斜率。

$$\frac{dV_{out}}{dV_{in}}=-\frac{g_{m1}}{g_{ds1}+1/(R_1+R_2)+[R_1/(R_1+R_2)]g_{m2}+g_{ds2}}.$$

其中 $g_m$ 和 $g_{ds}$ 分别是电流幅值对过驱动电压和漏源电压幅值的偏导。饱和区有

$$g_m=\frac{\partial I}{\partial V_{\mathrm{OV}}}=\beta V_{\mathrm{OV}}(1+\lambda V_D),\qquad g_{ds}=\frac{\partial I}{\partial V_D}=\tfrac12\beta V_{\mathrm{OV}}^2\lambda.$$

PMOS 刚导通时两项偏导均为零，故此处斜率连续。导通后若 PMOS 增量电导占主导，再增大下拉电流只需较小的额外输出压降，形成软钳位。

### 数值草图

取 $R_1=R_2=10\,\mathrm{k}\Omega$、$(\beta_1,\beta_2)=(0.5,10)\,\mathrm{mA/V^2}$。PMOS 刚导通时 $V_{SD2}=1.6\,\mathrm V$，故 $V_{out,2}=1.4\,\mathrm V$，电阻电流为 $0.080\,\mathrm{mA}$。由饱和区公式得 $V_{in,2}=1.230\,\mathrm V$。此处 $V_{\mathrm{OV},1}\approx0.530\,\mathrm V<1.4\,\mathrm V$，符合饱和条件。

在 $M_1$ 即将进入线性区的边界，$V_{out}=V_{\mathrm{OV},1}$。以 V 和 mA 为数值单位，将此等式和 $V_{SD2}=3-V_{out}$ 代入 PMOS 导通时的 KCL。

$$0.25V_{out}^2(1+0.1V_{out})=\frac{3-V_{out}}{20}+5[0.5(3-V_{out})-0.8]^2[1+0.2(3-V_{out})].$$

解得 $V_{out}=1.053\,\mathrm V$、$V_{in}=1.753\,\mathrm V$。此时 PMOS 过驱动约为 $0.173\,\mathrm V>0$，符合所用的负载电流式。

| $V_{in}$ (V) | 0.700 | 1.000 | 1.230 | 1.500 | 1.753 | 3.000 |
|---|---:|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 3.000 | 2.440 | 1.400 | 1.174 | 1.053 | 0.781 |
| 事件 | $M_1$ 开始导通 | | $M_2$ 开始导通 | | $M_1$ 进入线性区 | |

PMOS 开始导通时，$g_{m1}\approx0.3020\,\mathrm{mS}$、$g_{ds1}\approx0.00702\,\mathrm{mS}$，且 $g_{m2}=g_{ds2}=0$。斜率约为 $-0.3020/(0.0500+0.00702)=-5.30$。

在 $V_{in}=1.50\,\mathrm V$ 时，保留 KCL 解的未舍入位数得 $V_{out}\approx1.17362\,\mathrm V$，故 $V_{\mathrm{OV},1}=0.800\,\mathrm V$、$V_{\mathrm{OV},2}\approx0.11319\,\mathrm V$。两管均饱和，偏导 $(g_{m1},g_{ds1},g_{m2},g_{ds2})$ 约为 $(0.44694,0.01600,1.54535,0.01281)\,\mathrm{mS}$。代入得斜率 $-0.44694/(0.01600+0.05000+0.5\times1.54535+0.01281)\approx-0.5249$。同一组示例参数下若取 $\lambda=0$，后两个输入边界为 1.266 V 和 1.733 V。

![数值示例曲线](/q/R095/solution-plot.zh.svg)
