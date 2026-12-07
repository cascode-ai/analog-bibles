# 详细步骤 - R013

**思路：** 用源极节点 KCL 求浮动源极电压，并区分本征跨导与扫描电流曲线的斜率。

### 模型与节点方程

采用长沟道平方律模型，令 $\lambda=0.1\,\mathrm{V}^{-1}$，假设电流源理想且结电流可忽略。定义 $\beta=\mu_n C_{ox}W/L$、源极电压 $V_S$ 和过驱动电压 $V_{ov}=V_{GS}-V_{TH}$。体效应公式为

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

本题 $V_{GS}=2\,\mathrm V-V_S$、$V_{DS}=V_X-V_S$、$V_{SB}=V_S$；$V_{TH0}=0.7\,\mathrm V$、$\gamma=0.45\,\mathrm{V^{1/2}}$、$2|\phi_F|=0.9\,\mathrm V$。$R_1$ 跨接漏源，因此

$$I_X+\frac{V_X-V_S}{R_1}=I_1,\qquad
I_X=\begin{cases}
\beta(V_{ov}V_{DS}-V_{DS}^2/2)(1+\lambda V_{DS}),&0\le V_{DS}<V_{ov},\\
\beta V_{ov}^2(1+\lambda V_{DS})/2,&V_{DS}\ge V_{ov}>0,\\
0,&V_{ov}\le0.
\end{cases}$$

给定 $R_1,I_1,\beta$ 后，在模型适用范围内联立即可求得曲线。

### 工作区边界

在 $V_X=0$ 时，KCL 要求 $V_S<0$。仅考虑沟道的模型给出线性区工作和 $0<I_X<I_1$，不能断言沟道必定承担大部分 $I_1$。若 $V_{DS}\ll V_{ov}$，由 $R_{on}\simeq1/(\beta V_{ov})$ 得 $I_X\simeq I_1R_1/(R_1+R_{on})$。

进入饱和区的边界为 $V_{DS}=V_{ov}$，即 $V_X=2\,\mathrm V-V_{TH}(V_S)$。由 KCL 得

$$\frac{\beta}{2}u_B^2(1+\lambda u_B)+\frac{u_B}{R_1}=I_1,\qquad
u_B=V_{ov,B}=V_{DS,B}>0.$$

再解 $2\,\mathrm V-V_S-V_{TH}(V_S)=u_B$ 得边界源极电压。饱和要求漏极电压不低于栅极电压减阈值电压。

截止时，代入题给体效应参数求解 $2\,\mathrm V-V_{S,off}=V_{TH}(V_{S,off})$：

$$V_{S,off}=1.0918\,\mathrm V,\qquad V_{X,off}=1.0918\,\mathrm V+I_1R_1.$$

此后 $I_X=g_m=0$，$V_S=V_X-I_1R_1$。只有 $I_1R_1\le1.9082\,\mathrm V$ 时，0–3 V 扫描才能达到截止。

### 电流斜率与本征跨导

定义 $G_1=1/R_1$，$g_m=\partial I_X/\partial V_{GS}$（固定 $V_{DS},V_{BS}$），$g_{mb}=\partial I_X/\partial V_{BS}$，$g_{ds}=\partial I_X/\partial V_{DS}$。栅极和衬底电压固定，对 KCL 微分得

$$[g_{ds}+G_1](dV_X-dV_S)-(g_m+g_{mb})dV_S=0,$$

$$\frac{dI_X}{dV_X}=-\frac{G_1(g_m+g_{mb})}{g_m+g_{mb}+g_{ds}+G_1}<0.$$

因此导通时 $I_X$ 单调下降，并在截止处以零斜率趋于零。所求 $g_m$ 并非 $dI_X/dV_X$：

$$g_m=\begin{cases}\beta V_{DS}(1+\lambda V_{DS}),&\text{线性区},\\\beta V_{ov}(1+\lambda V_{DS}),&\text{饱和区},\\0,&\text{截止区}.\end{cases}$$

线性区中漏源电压增大，故跨导上升。饱和区若 $g_{ds,B}\le G_1$，则跨导从边界起下降；否则继续上升至 $g_{ds}=G_1$ 的内部峰值，或在扫描提前结束时于扫尾达到最大值。

$$F=1+\lambda V_{DS},\quad \eta=\frac{dV_{TH}}{dV_S},\quad
D=g_m(1+\eta)+g_{ds}+G_1,\quad G_1=\frac1{R_1},$$
$$\left.\frac{dg_m}{dV_X}\right|_{\mathrm{sat}}
=\frac{\beta(1+\eta)F(g_{ds}-G_1)}{D},\qquad g_{ds}=\frac{\beta\lambda V_{ov}^2}{2}.$$

### 计算示例与模型限制

沿用示例 $I_1=1\,\mathrm{mA}$、$R_1=1\,\mathrm{k\Omega}$、$\beta=1\,\mathrm{mA/V^2}$。边界方程为 $u_B^2(1+0.1u_B)/2+u_B=1$（电流以 mA、电压以 V 计），正根 $u_B=0.72119\,\mathrm V$。代入体效应关系求源压，得到 $V_X=1.19875\,\mathrm V$、$V_S=0.47756\,\mathrm V$、$I_X=0.27881\,\mathrm{mA}$、$g_m=0.77320\,\mathrm{mS}$。此处 $g_{ds}=0.02601\,\mathrm{mS}<G_1=1\,\mathrm{mS}$，故本例在边界达到跨导峰值。截止仍为 2.09181 V。

令 $V_S=0$，以 $V_{ov}=1.3\,\mathrm V$ 联立电流式和 KCL，得零体偏输入 0.47309 V。更低输入用灰区表示，不给出无条件物理曲线；源体结正偏电流与吸流源顺从可能改变波形。源压非负时实际吸流源也可能需要额外裕量。

反例：$I_1=0.7\,\mathrm{mA}$、$R_1=20\,\mathrm{k\Omega}$、$\beta=1\,\mathrm{mA/V^2}$ 时，转折为 1.25936 V，跨导为 1.19647 mS；在饱和区内部 2.24532 V 处达到 1.20000 mS。

![答案曲线](/q/R013/solution-r013.zh.svg)
