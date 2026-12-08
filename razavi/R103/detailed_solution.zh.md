# 详细解答 - R103

### 器件模型

使用表 2.1 的 $\lambda_n=0.1\,\mathrm{V^{-1}}$，$V_{DD}=3\,\mathrm V$。

令 $u$ 为过驱动电压，$d\ge0$ 为漏源电压幅值，$\beta=\mu C_{ox}W/L$。Level 1 模型的电流幅值为
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

对源极电位升高且 $s=V_{SB}$ 的 NMOS，采用
$$V_{TH}(s)=0.7\,\mathrm V+0.45\,\mathrm{V^{1/2}}\big(\sqrt{0.9\,\mathrm V+s}-\sqrt{0.9\,\mathrm V}\big).$$

### 源极和漏极节点的电流平衡

$V_X$ 确定 NMOS 的源极电压。测试源与晶体管向源极节点提供的电流之和流入 $R_S$。晶体管的漏极电流经 $R_D$ 从电源取得。因此
$$I_X=\frac{V_X}{R_S}-I_{D1},\qquad V_D=3\,\mathrm V-R_DI_{D1}.$$
衬底接地，故 $V_{SB}=V_X$。$V_X$ 上升会使 $V_{GS}=V_b-V_X$ 减小，且 $V_{TH}(V_X)$ 增大。因此过驱动 $u=V_b-V_X-V_{TH}(V_X)$ 严格递减。若 $u(0)\le0$，则晶体管全程截止。若 $u(0)>0$，解 $V_X+V_{TH}(V_X)=V_b$ 求截止点，只保留 0 到 3 V 内的转折。体效应使正的截止根低于 $V_b-0.7$ V。

### 选择导通区公式并检查连续性

饱和时 $I_{D1}=A(1+\lambda_n V_{DS})$，其中 $A=\beta u^2/2$。代入 $V_{DS}=3\,\mathrm V-V_X-R_DI_{D1}$，解得
$$I_{D1}=\frac{A[1+\lambda_n(3\,\mathrm V-V_X)]}{1+\lambda_n R_D A}.$$
检查 $V_{DS}\ge u>0$。若 $u>0$ 但不满足该判据，用 $I_{D1}=\beta(uV_{DS}-V_{DS}^2/2)(1+\lambda_n V_{DS})$ 与漏极方程联立，在 $0\le V_{DS}<u$ 内求解。将 $V_D=V_b-V_{TH}(V_X)$，即 $V_{DS}=u$，代入方程求导通区边界。较大的 $R_D$ 可使起点落在线性区。

在导通段，令 $g_m$、$g_{mb}$、$g_{ds}$ 分别为栅极跨导、衬底跨导及漏端电导。由于 $\delta V_D=-R_D\delta I_{D1}$，电流变化为 $\delta I_{D1}=-(g_m+g_{mb}+g_{ds})\delta V_X-g_{ds}R_D\delta I_{D1}$。因此
$$\frac{dI_X}{dV_X}=\frac1{R_S}+\frac{g_m+g_{mb}+g_{ds}}{1+R_Dg_{ds}}>0.$$
若从导通侧到达截止点，平方律电流及其导数在该点均为零。曲线与电阻直线相切，且终点电流为 $3\,\mathrm V/R_S$。若在 3 V 时晶体管仍导通，该处的 $V_{DS}$ 为零，因此终点仍为 $3\,\mathrm V/R_S$。导通曲线到达终点时的斜率可以不同于电阻直线。取 $\lambda=0$ 时，饱和段斜率化为 $1/R_S+g_m+g_{mb}$。

### 数值草图

取 $V_b=1.5$ V、$\beta=2\,\mathrm{mA/V^2}$、$R_D=R_S=2\,\mathrm{k}\Omega$。在 $V_X=0$ 处，过驱动为 0.8 V，$A=0.640$ mA。代入得 $I_{D1}=0.640(1+0.30)/(1+0.128)=0.738$ mA、$V_D=1.525$ V，满足饱和判据。解 $I_{D1}=V_X/R_S$ 得过零点 $V_X=0.348$ V。由截止条件解得 $V_X=0.6641$ V。

| $V_X$ (V) | 0 | 0.348 | 0.500 | 0.664 | 3.000 |
|---|---:|---:|---:|---:|---:|
| $I_X$ (mA) | −0.738 | 0 | 0.203 | 0.332 | 1.500 |

仅将 $R_D$ 增至 $10\,\mathrm{k}\Omega$ 时，$V_X=0$ 的线性区解为 $V_D=0.196$ V、$I_X=-0.2804$ mA。再代入 $V_{DS}=u$ 得线性区到饱和区的边界 $V_X\approx0.274$ V。若使用图中的 $R_D=2\,\mathrm{k}\Omega$ 并令 $\lambda=0$，则起始电流为 $-0.640$ mA，过零点为 0.325 V。

![数值示例曲线](/q/R103/solution-01.zh.svg)
