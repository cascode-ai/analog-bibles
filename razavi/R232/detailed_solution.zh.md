# 详细解答 - R232

### 求 NMOS 和 PMOS 基准电流

导通的饱和器件满足
$$I_D=\tfrac12\beta V_{ov}^2(1+\lambda V_{DS}^{*}),$$
其中 NMOS 的 $V_{DS}^{*}$ 取 $V_{DS}$，PMOS 取 $V_{SD}$，$V_{ov}$ 为正过驱动。镜像比因此等于尺寸比乘以调制因子之比。由表 2.1（`TOX = 9e-9 m`，`UO = 350 / 100 cm^2/V/s`）及 $\varepsilon_{ox}=3.9\varepsilon_0$，得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$，从而 $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$。按教材对图 5.8 未标注尺寸器件的常规约定，取 $M_1,M_2$ 为 $(W/L)_N=10/0.5=20$，$M_3$–$M_6$ 及二极管连接基准 PMOS 为 $(W/L)_P=10/0.5=20$，NMOS 衬底接地、PMOS 衬底接 $V_{DD}=3\ \mathrm{V}$。于是 $\beta_n=\mu_n C_{ox}(W/L)_N=2.68\ \mathrm{mA/V^2}$、$\beta_p=\mu_p C_{ox}(W/L)_P=0.768\ \mathrm{mA/V^2}$。先按教材常规做法假设所有晶体管饱和（末节校验工作区）。

记第一个基准节点为 $X=V_X=V_{GS0}$，PMOS 基准管的 $V_{SG,\mathrm{ref}}$ 为 $w$、其电流为 $I_B$。两个基准关系为
$$
I_{REF}=\tfrac12\beta_n(X-V_{TH0})^2(1+\lambda_n X),\qquad
2I_{REF}\frac{1+\lambda_n(V_{DD}-w)}{1+\lambda_n X}
=\tfrac12\beta_p(w-|V_{THP}|)^2(1+\lambda_p w)=I_B.
$$
对第一个基准方程取正平方根，将过驱动单独放在等式一边。在调制因子中使用上一轮电压 $X_k$，得到不动点更新式

$$X_{k+1}=V_{TH0}+\sqrt{\frac{2I_{REF}}{\beta_n(1+\lambda_n X_k)}}.$$

从无沟道长度调制时的二极管电压 $X_0=V_{TH0}+\sqrt{2I_{REF}/\beta_n}=0.973179\ \mathrm{V}$ 开始。第一轮为

$$
X_1=0.7\ \mathrm{V}+
\sqrt{\frac{2(0.100\ \mathrm{mA})}{(2.68\ \mathrm{mA/V^2})[1+(0.1\ \mathrm{V^{-1}})(0.973179\ \mathrm{V})]}}
\simeq0.960784\ \mathrm{V}.
$$

第二轮得到 $X_2=0.960932\ \mathrm{V}$，继续迭代得 $X=0.960930\ \mathrm{V}$。

已知 $X$ 后，先用第二个基准方程的 NMOS 一侧计算试探值 $w_k$ 下的 $I_B$。对 PMOS 方程取正过驱动根，在调制因子中使用上一轮电压，更新 $w$：

$$
I_B(w_k)=2I_{REF}\frac{1+\lambda_n(V_{DD}-w_k)}{1+\lambda_n X},\qquad
w_{k+1}=|V_{THP}|+\sqrt{\frac{2I_B(w_k)}{\beta_p(1+\lambda_p w_k)}}.
$$

取 $\lambda=0$ 时的 $w_0=|V_{THP}|+\sqrt{4I_{REF}/\beta_p}=1.521688\ \mathrm{V}$，得 $I_B(w_0)=209.440\ \mu\mathrm A$，进而得到

$$
w_1=0.8\ \mathrm{V}+
\sqrt{\frac{2(0.209440\ \mathrm{mA})}{(0.768\ \mathrm{mA/V^2})[1+(0.2\ \mathrm{V^{-1}})(1.521688\ \mathrm{V})]}}
\simeq1.446651\ \mathrm{V}.
$$

下一轮给出 $w_2=1.452526\ \mathrm{V}$，继续迭代收敛到 $w=1.452096\ \mathrm{V}$。将其代入 NMOS 一侧，得

$$
I_B=(200\ \mu\mathrm A)
\frac{1+(0.1\ \mathrm{V^{-1}})(3.000-1.452096)\ \mathrm{V}}{1+(0.1\ \mathrm{V^{-1}})(0.960930\ \mathrm{V})}
\simeq210.710\ \mu\mathrm A.
$$

两倍尺寸 NMOS 的漏压 $V_{DD}-w=1.547904\ \mathrm{V}$，高于其过驱动 $X-V_{TH0}=0.260930\ \mathrm{V}$。

### 联立漏节点和共源节点的电流平衡

定义 $p=V_P$、$s=V_{SD3}=V_{DD}-V_{D3}$。每个二极管负载与并联的 PMOS 镜像输出管共用这个 $V_{SD}$，但栅极偏置不同。暂将尾管视为饱和，镜像关系和节点电流定律给出
$$
\begin{aligned}
I_T(p)&=5I_{REF}\frac{1+\lambda_n p}{1+\lambda_n X},\\
I_5(s)&=I_B\frac{1+\lambda_p s}{1+\lambda_p w},\\
I_3(s)&=\tfrac12\beta_p(s-|V_{THP}|)^2(1+\lambda_p s),\\
I_3(s)+I_5(s)&=I_T(p)/2.
\end{aligned}
$$
输入相等、支路匹配时有 $I_{D1}=I_{D2}=I_T/2$。计入 NMOS 体效应与输入管漏压，输入电流方程为
$$
V_{TH1}(p)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+p}-\sqrt{2|\phi_F|}),\qquad
\tfrac12\beta_n[V_{in,CM}-p-V_{TH1}(p)]^2[1+\lambda_n(V_{DD}-s-p)]=I_T(p)/2.
$$
迭代时，在每个方程中先用试探值计算电流和调制因子，再反解正过驱动。先更新漏节点对应的 $s$，再更新源节点电压 $p$。输入管调制因子中取已更新的 $s_{k+1}$ 和上一轮 $p_k$：

$$
\begin{aligned}
s_{k+1}&=|V_{THP}|+\sqrt{\frac{2[I_T(p_k)/2-I_5(s_k)]}{\beta_p(1+\lambda_p s_k)}},\\
p_{k+1}&=V_{in,CM}-V_{TH1}(p_k)
-\sqrt{\frac{I_T(p_k)}{\beta_n[1+\lambda_n(V_{DD}-s_{k+1}-p_k)]}} .
\end{aligned}
$$

由无沟道长度调制（$\lambda=0$）的基准解出发：$I_{T0}=5I_{REF}=500\ \mu\mathrm A$、$I_{B0}=2I_{REF}=200\ \mu\mathrm A$、$I_{D3,0}=I_{T0}/2-I_{B0}=50\ \mu\mathrm A$，由 $V_{in,CM}-p_0=V_{TH1}(p_0)+\sqrt{I_{T0}/\beta_n}$ 解得 $p_0\approx0.137\ \mathrm{V}$，并由 $s_0=|V_{THP}|+\sqrt{2(50\ \mu\mathrm A)/\beta_p}=1.160844\ \mathrm{V}$ 作为迭代初值。由镜像关系得 $I_T(p_0)=462.415\ \mu\mathrm A$、$I_5(s_0)=201.199\ \mu\mathrm A$。由体效应公式得 $V_{TH1}(p_0)=0.731342\ \mathrm{V}$。第一轮为

$$
\begin{aligned}
s_1&=0.8\ \mathrm{V}+
\sqrt{\frac{2(0.462415/2-0.201199)\ \mathrm{mA}}{(0.768\ \mathrm{mA/V^2})[1+(0.2\ \mathrm{V^{-1}})(1.160844\ \mathrm{V})]}}
\simeq1.051840\ \mathrm{V},\\
p_1&=1.3\ \mathrm{V}-0.731342\ \mathrm{V}
-\sqrt{\frac{0.462415\ \mathrm{mA}}{(2.68\ \mathrm{mA/V^2})[1+(0.1\ \mathrm{V^{-1}})(1.811160\ \mathrm{V})]}}
\simeq0.186448\ \mathrm{V}.
\end{aligned}
$$

其中 $1.811160\ \mathrm{V}=V_{DD}-s_1-p_0$ 是本轮更新使用的输入管漏源电压。第二轮得 $(p_2,s_2)=(0.173564,\ 1.073224)\ \mathrm{V}$。继续迭代得 $p=0.176201\ \mathrm{V}$、$s=1.069605\ \mathrm{V}$，过驱动均为正。

将收敛点的电压代入镜像比，再从半个尾电流中扣除 $M_5$ 的电流：

$$
\begin{aligned}
I_T&=(500\ \mu\mathrm A)
\frac{1+(0.1\ \mathrm{V^{-1}})(0.176201\ \mathrm{V})}{1+(0.1\ \mathrm{V^{-1}})(0.960930\ \mathrm{V})}
\simeq464.203\ \mu\mathrm A,\\
I_5&=(210.7103\ \mu\mathrm A)
\frac{1+(0.2\ \mathrm{V^{-1}})(1.069605\ \mathrm{V})}{1+(0.2\ \mathrm{V^{-1}})(1.452096\ \mathrm{V})}
\simeq198.219\ \mu\mathrm A,\\
I_3&=(464.203/2-198.219)\ \mu\mathrm A\simeq33.883\ \mu\mathrm A.
\end{aligned}
$$

由右支路对称性可知 $I_{D4}=I_{D3}$。以微安计，节点电流验证为 $198.219+33.883\approx464.203/2$。尾管漏压低于 $X$，沟道长度调制使尾电流镜像比减小。负载电流是两股较大电流的差值，因此变化约为 $32\%$。

### 检查器件工作区

计算点的 $V_{DS1}=V_{DD}-s-p=1.754\ \mathrm{V}$ 高于输入管过驱动 $0.384\ \mathrm{V}$。同时 $V_{SD5}=s=1.070\ \mathrm{V}>w-|V_{THP}|=0.652\ \mathrm{V}$。导通的二极管连接器件满足饱和。尾管则有 $p=0.1762\ \mathrm{V}<X-V_{TH0}=0.2609\ \mathrm{V}$。

作为线性区核对，将同一线性调制因子延伸到尾管的线性区电流关系，仅将 $I_T(p)$ 替换为
$$I_T(p)=5\beta_n\big[(X-V_{TH0})p-p^2/2\big](1+\lambda_n p).$$
联立同一组平衡方程，得 $p=0.188965\ \mathrm{V}$、$I_T=429.43\ \mu\mathrm A$、$I_{D3}=I_{D4}=18.72\ \mu\mathrm A$，基准 PMOS 电流仍为 $I_B=210.71\ \mu\mathrm A$。此时尾管在线性区，且 $V_{DS1}\approx1.810\ \mathrm{V}$、$V_{SD5}\approx1.002\ \mathrm{V}$ 仍满足其他饱和条件。该自洽备选解采用上述线性区模型扩展。
