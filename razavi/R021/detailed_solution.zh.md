# 详细步骤 - R021

**思路：** 确定工作源极和随体偏变化的阈值，求解电阻负载方程，再画出仅计沟道电流的适用区段。

### 端电压与模型

栅极固定在 2 V，一个沟道端固定在 1 V，体端由 $V_{in}$ 驱动。先忽略结电流。若 $V_{out}$ 从上方趋近 1 V，则 $V_{DS}$ 与沟道电流均趋于零，而 $R_1$ 仍提供 $(3\,\mathrm V-V_{out})/R_1>0$ 的电流。若输出低于 1 V，沟道电流也会从固定端流入输出。因此，仅计沟道时工作点高于 1 V，固定端是工作源极。

一级模型的体效应公式为

$$V_{TH}=V_{TH0}+\gamma\left[\sqrt{2\Phi_F+V_{SB}}-\sqrt{2\Phi_F}\right].$$

代入 $V_{TH0}=0.7\,\mathrm V$、$\gamma=0.45\,\mathrm{V^{1/2}}$、$2\Phi_F=0.9\,\mathrm V$ 以及 $V_{SB}=1\,\mathrm V-V_{in}$。在 $0\le V_{in}\le1\,\mathrm V$ 内，$V_{TH}$ 从 0.8934 V 降至 0.7000 V。由于 $V_{GS}=1\,\mathrm V$，过驱动 $V_{OV}=V_{GS}-V_{TH}$ 在起点已为正，由 0.1066 V 增至 0.3000 V。这一区间源体结反偏或零偏。

### 负载方程与工作区检验

定义 $\beta=\mu_n C_{ox}W/L$（单位为 $\mathrm{A/V^2}$）和 $V_{DS}=V_{out}-1\,\mathrm V$。取 $\lambda=0.1\,\mathrm{V^{-1}}$，采用连续的一级沟道模型。由 KCL，电阻电流等于沟道电流。

$$\frac{3\,\mathrm V-V_{out}}{R_1}=
\begin{cases}
\dfrac{\beta}{2}V_{OV}^2(1+\lambda V_{DS}), & V_{DS}\ge V_{OV},\\
\beta\left(V_{OV}V_{DS}-\dfrac{V_{DS}^2}{2}\right)(1+\lambda V_{DS}), & 0<V_{DS}<V_{OV}.
\end{cases}$$

在饱和区，将 $V_{out}=1\,\mathrm V+V_{DS}$ 代入方程，解出 $V_{DS}$。

$$V_{DS}=\frac{2\,\mathrm V-\beta R_1 V_{OV}^2/2}{1+\lambda\beta R_1 V_{OV}^2/2},\qquad V_{out}=1\,\mathrm V+V_{DS}.$$

令 $V_{DS}=V_{OV}$，求指定输入下保持饱和的 $\beta R_1$ 上限。

$$(\beta R_1)_{\mathrm{sat,max}}=\frac{2(2\,\mathrm V-V_{OV})}{V_{OV}^2(1+\lambda V_{OV})}.$$

$V_{in}=0$ 时，上限约为 $329.6\,\mathrm{V^{-1}}$，输入为 1 V 时，上限为 $36.68\,\mathrm{V^{-1}}$。例如取 $\beta R_1=10\,\mathrm{V^{-1}}$、$V_{in}=1\,\mathrm V$，则 $\beta R_1 V_{OV}^2/2=0.450\,\mathrm V$。可得 $V_{DS}=1.550\,\mathrm V/1.045=1.483\,\mathrm V$，$V_{out}=2.483\,\mathrm V$。所得 $V_{DS}$ 大于 0.300 V，满足饱和条件。

### 线性区与斜率

若饱和条件不成立，则在 $0<V_{DS}<V_{OV}$ 内求解线性区负载方程。当 $V_{DS}$ 增大时，负载电流下降而沟道电流上升，因此根唯一。取 $\beta R_1=100\,\mathrm{V^{-1}}$ 时，工作区判据在 $V_{in}\approx0.4688\,\mathrm V$、$V_{out}\approx1.189\,\mathrm V$ 处取等号。两区的电流公式及其一阶偏导在 $V_{DS}=V_{OV}$ 处一致，因此这一点的传输斜率连续。取 $\beta R_1=1000\,\mathrm{V^{-1}}$ 时，求线性区方程可得到表中的低输出电平。

| $\beta R_1$ (单位 $\mathrm{V^{-1}}$) | $V_{out}$ 在 $V_{in}=0$ (V) | $V_{out}$ 在 $V_{in}=1\,\mathrm V$ (V) | 沿输入扫描的工作区 |
| --- | --- | --- | --- |
| 10 | 2.932 | 2.483 | 饱和区 |
| 100 | 2.355 | 1.073 | 饱和区进入线性区 |
| 1000 | 1.0205 | 1.0067 | 线性区 |

求斜率时，$dV_{GS}=0$、$dV_{BS}=dV_{in}$、$dV_{DS}=dV_{out}$。令电阻增量电流等于沟道增量电流，再移项。

$$-\frac{dV_{out}}{R_1}=g_{mb}\,dV_{in}+g_{ds}\,dV_{out},\qquad
\frac{dV_{out}}{dV_{in}}=-\frac{R_1g_{mb}}{1+R_1g_{ds}}<0.$$

其中 $g_{mb}=\eta g_m$，$\eta=\gamma/[2\sqrt{2\Phi_F+V_{SB}}]$，$g_{ds}$ 为沟道输出电导。在饱和区，$g_m=\beta V_{OV}(1+\lambda V_{DS})$、$g_{ds}=\lambda\beta V_{OV}^2/2$。代入饱和解可见，$g_{mb}$ 随 $V_{in}$ 增大，其中因子 $V_{OV}/(1+\lambda\beta R_1 V_{OV}^2/2)$ 在饱和范围内递增。斜率幅值正比于 $\eta V_{OV}/(1+\lambda\beta R_1 V_{OV}^2/2)^2$。输入升高时，$\eta$ 与 $V_{OV}$ 都增大。由工作区判据，饱和时 $\lambda\beta R_1 V_{OV}^2/2<0.2$，因此上述与 $V_{OV}$ 有关的因子也随之增大，饱和段曲线向下凹。

### 结正偏区间

$V_{in}=1\,\mathrm V$ 时源体结零偏，输入高于 1 V 时该结正偏。当 $1\,\mathrm V<V_{in}<V_{out}$ 时，漏体结仍反偏。若源结注入显著，漏极可经横向 npn 收集电子，从输出节点再吸收一部分电流。当 $V_{in}>V_{out}$ 时，漏体结转为正偏，向输出节点注入电流。该分量会限制输出下探，若占主导也可使输出回升。实际续线取决于负载、结参数与双极收集。

### 结论

仅计沟道电流时，图示分支下降至 $V_{in}=1\,\mathrm V$，输出电平随负载而变。灰区延伸至 3 V，定量作图需要结模型。

![输出随体端输入变化](/q/R021/solution-vout.zh.svg)
