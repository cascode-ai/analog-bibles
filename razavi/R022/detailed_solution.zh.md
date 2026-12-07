# 详细步骤 - R022

**思路：** 识别电位较低的沟道端，列输出节点 KCL，并求出源体结达到零偏的输入点。

### 模型与端电压

对称 NMOS 以电位较低的沟道端为工作源极。仅计沟道电流时，电阻使 $V_{out}<2\,\mathrm V$，故 $V_G=V_D=2\,\mathrm V$、$V_S=V_{out}$、$V_B=V_{in}$。取 $\gamma=0.45\,\mathrm{V^{1/2}}$，体效应公式为

$$V_{TH}(V_{SB})=0.7\,\mathrm V+\gamma\left[\sqrt{0.9\,\mathrm V+V_{SB}}-\sqrt{0.9\,\mathrm V}\right],\qquad V_{SB}=V_{out}-V_{in}.$$

令 $u=V_{GS}-V_{TH}$。在 $u>0$ 且 $V_{SB}\ge0$ 的范围内，因 $V_{DS}=V_{GS}\ge u$，沟道处于饱和区。定义 $\beta=\mu_nC_{ox}W/L$，单位为 $\mathrm{A/V^2}$，并取表 2.1 的 $\lambda=0.1\,\mathrm{V^{-1}}$。

### KCL 与输出电平

令饱和电流 $\beta u^2(1+\lambda V_{DS})/2$ 等于负载电流 $V_{out}/R_1$。取正平方根，得到每个输入点要解的方程。

$$V_{out}+V_{TH}(V_{out}-V_{in})+h(V_{out})=2\,\mathrm V,\qquad h(v)=\sqrt{\frac{2v}{\beta R_1[1+\lambda(2\,\mathrm V-v)]}}.$$

例如 $V_{in}=0$、$\beta R_1=10\,\mathrm{V^{-1}}$ 时，解得 $V_{out}=0.77354\,\mathrm V$。此时 $V_{TH}=0.85524\,\mathrm V$，$h(V_{out})=0.37122\,\mathrm V$。三项之和为 2 V，且过驱动为正。轻载曲线是仅计沟道电流时 $\beta R_1\to\infty$ 的极限，求解时令 $h=0$。

### 斜率与结偏置限制

在有限负载下，定义 $g_m=\beta u(1+\lambda V_{DS})$、$g_{ds}=\lambda\beta u^2/2$ 和 $g_{mb}=\eta g_m$，其中 $\eta=\gamma/[2\sqrt{0.9\,\mathrm V+V_{SB}}]$。输出上升会降低 $V_{GS}$ 和 $V_{DS}$，而 $V_{BS}$ 的变化量为 $dV_{in}-dV_{out}$。流入输出节点的沟道增量电流等于流过负载电阻的增量电流。

$g_{mb}\,dV_{in}-(g_m+g_{mb}+g_{ds})\,dV_{out}=\frac{dV_{out}}{R_1}.$

移项得到

$$\frac{dV_{out}}{dV_{in}}=\frac{g_{mb}}{g_m+g_{mb}+g_{ds}+1/R_1}.$$

斜率为正且小于 1，在所绘区段内随输入增大。由求根方程，斜率也可写成 $\eta/(1+\eta+h')$。随着 $V_{in}$ 上升，$V_{SB}$ 下降，$\eta$ 增大。对有限负载，$h'(v)$ 与 $[v(1+\lambda(2\,\mathrm V-v))^3]^{-1/2}$ 成正比，在所绘电压范围内随 $v$ 增大而减小。轻载极限下 $h'=0$。

当 $V_{in}=V_{out}$ 时，$V_{SB}=0$，故 $V_{TH}=0.7\,\mathrm V$。把此阈值代入同一方程即可求得各端点。

| $\beta R_1$（$\mathrm{V^{-1}}$） | $V_{in}=0$ 时的 $V_{out}$（V） | 源体结零偏时的输入（V） |
| --- | --- | --- |
| 10 | 0.77354 | 0.89783 |
| 100 | 0.97720 | 1.15412 |
| 轻载极限 | 1.09181 | 1.30000 |

当 $V_{in}>V_{out}$ 时，p 型衬底与 n+ 输出端之间的结正偏，向 $R_1$ 注入电流并进一步抬高 $V_{out}$。若 $V_{out}$ 升至 2 V 以上，固定电位端成为有效源极，$V_{GS}=0$，按增强型沟道模型判断沟道截止。$V_{in}>2\,\mathrm V$ 时，衬底与固定端之间的结也正偏，并从输入端分流。续线的具体数值取决于结参数和负载。 在这一范围内，输出节点 KCL 除沟道电流外还需计入衬底经结流向输出端的电流。

### 结论

饱和沟道分支向上延伸至各自随负载而变的零偏端点。横轴覆盖完整的 0–3 V 输入范围，越过各自端点后的定量曲线需要结参数。

![答案曲线：传输特性](/q/R022/solution-transfer.zh.svg)
