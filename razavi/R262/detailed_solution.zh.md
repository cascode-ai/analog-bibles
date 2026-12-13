# 详细解答 - R262

### 参考支路的斜坡

图 5.59(a) 中，$M_2$ 的栅漏接 X，源极为 $S=V_{C1}$。$M_1$ 的源极接地，栅极由 X 驱动。采用衬底接地的平方律模型，作图时忽略沟道长度调制，即 $\lambda\approx 0$。令 $\beta=\mu_n C_{\rm ox}(W/L)$，$V_{T0}=0.7\,\mathrm V$。

MOS 栅极不吸取电流，故 $I_{\rm REF}$ 经 $M_2$ 流入 $C_1$。代入题图中的初值：

$$
C_1\frac{dS}{dt}=I_{\rm REF},\qquad S(0)=0,\qquad S(t)=\frac{I_{\rm REF}}{C_1}t.
$$

二极管连接的 $M_2$ 导通时饱和。源极上升使阈值升高，恒定电流则决定过驱动电压 $u_0=\sqrt{2I_{\rm REF}/\beta}$。取 $\Phi=0.9\,\mathrm V$、$\gamma=0.45\,\mathrm{V}^{1/2}$：

$$
V_T(S)=V_{T0}+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi}),\qquad
V_X=S+V_T(S)+u_0.
$$

因此 $V_X(0^+)=V_{T0}+u_0$，且 $dV_X/dt=[1+\gamma/(2\sqrt{\Phi+S})]I_{\rm REF}/C_1$。斜率为正，并随 $S$ 升高略有减小。

### 负载线与转区边界

$M_1$ 的源极接地，因此其过驱动电压为 $u=V_X-V_{T0}$、漏源电压为 $V_Y$。由 KCL 有 $(V_{DD}-V_Y)/R_1=I_{D1}$。先试算饱和值 $Y_{\rm sat}=V_{DD}-R_1\beta u^2/2$，若 $Y_{\rm sat}\ge u$，便采用此解。在 $t=0^+$，饱和条件为 $V_{DD}-R_1I_{\rm REF}\ge u_0$，此时初始电流为 $I_{\rm REF}$。随着 $u$ 增大，饱和区内的 $V_Y$ 随时间近似沿开口向下的抛物线下降。

饱和边界是 $V_{DD}=u+R_1\beta u^2/2$。若 $Y_{\rm sat}<u$，改用线性区电流。令 $a=R_1\beta$，解二次方程并取满足 $0\le V_Y<u$ 的根：

$$
\frac{V_{DD}-V_Y}{R_1}=\beta\left(uV_Y-\tfrac12V_Y^2\right),\qquad
V_Y=\frac{2V_{DD}}{1+au+\sqrt{(1+au)^2-2aV_{DD}}}.
$$

若初始就不满足饱和判据，初值也使用此根。两区电流公式及其一阶导数在 $V_Y=u$ 处相同，因此电压和斜率连续。进入深线性区后，$V_Y\ll u$，导通电阻为 $R_{\rm on}\approx1/(\beta u)$，所以在理想斜坡持续时，$V_Y\approx V_{DD}/(1+a u)$ 缓慢趋于零。

### 示例与电流源的电压余量

取 $V_{DD}=3\,\mathrm V$、$\beta=2.68\,\mathrm{mA/V^2}$、$I_{\rm REF}=100\,\mu\mathrm A$、$R_1=10\,\mathrm{k\Omega}$、$C_1=10\,\mathrm{pF}$。于是 $u_0=0.27318\,\mathrm V$、$I_{\rm REF}/C_1=10\,\mathrm{V/\mu s}$，且 $V_Y(0^+)=2\,\mathrm V>u_0$。边界方程 $3\,\mathrm V=u+(13.4\,\mathrm{V^{-1}})u^2$ 给出 $u=0.43732\,\mathrm V$。把 $V_X=V_{T0}+u$ 代回斜坡方程，得 $S=0.13356\,\mathrm V$、$t=13.36\,\mathrm{ns}$。在 $20\,\mathrm{ns}$，$V_X=1.21824\,\mathrm V$，线性区负载线的根给出 $V_Y=0.26442\,\mathrm V$。

![Vₓ 与 Vᵧ 随时间变化的曲线](/q/R262/solution-waveforms.zh.svg)

理想示例中，$V_X$ 在 $172.47\,\mathrm{ns}$ 越过 $3\,\mathrm V$ 后继续上升。对于实际电流源，应在充电方程中代入其在 $V_X$ 下能提供的电流。电流源的电压余量与输出特性决定斜坡何时偏离以及最终电平。若某种实现最终使 $V_X\approx V_{DD}$ 且参考支路电流趋于零，则在此示例中，由上面的阈值关系得 $S_\infty\approx1.965\,\mathrm V$，由线性区负载线得 $V_{Y,\infty}\approx0.05\,\mathrm V$。
