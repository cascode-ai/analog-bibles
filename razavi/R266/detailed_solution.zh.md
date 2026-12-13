# 详细解答 - R266

### 节点 X 与 M₂ 源极的 KCL

图 5.59(e) 中，$C_1$ 接在 X 与 $M_2$ 源极 $S$ 之间，以 X 为电压正端。$M_2$ 的栅漏和 $M_1$ 的栅极均接 X。忽略栅极与体结电流，沟道电流采用平方律模型，取 $\lambda\approx0$、$\beta=\mu_n C_{\rm ox}(W/L)$。

由沟道流入源极节点的 $I_{D2}$ 必须经电容回到 X。在 X 列 KCL：

$$
\frac{V_{DD}-V_X}{R_1}+I_{D2}=I_{D2}
\quad\Longrightarrow\quad V_X=V_{DD}.
$$

当 $M_2$ 截止、回路电流为零时，此结论也成立。

### 节点 Y 的恒定电压与工作区

$M_1$ 的源极接地，栅压为 $V_{DD}$。由 $V_{DD}=3\,\mathrm V$、$V_{T0}=0.7\,\mathrm V$ 得过驱动电压 $u=2.3\,\mathrm V$。在漏极列 KCL 得 $(V_{DD}-V_Y)/R_1=I_{D1}$，负载线中没有随时间变化的输入。

饱和试算值为 $V_Y=V_{DD}-R_1\beta u^2/2$。要求 $V_Y\ge u$，即 $R_1\beta\le 2(V_{DD}-u)/u^2=0.26465\,\mathrm{V^{-1}}$。超过此界限，$M_1$ 在线性区。将 $\beta(uV_Y-V_Y^2/2)$ 代入 $I_{D1}$，取 $[0,u)$ 内的根：

$$
V_Y=\frac{2V_{DD}}{1+au+\sqrt{(1+au)^2-2aV_{DD}}},\qquad a=R_1\beta.
$$

当 $\beta=2.68\,\mathrm{mA/V^2}$、$R_1=10\,\mathrm{k\Omega}$ 时，$a=26.8\,\mathrm{V^{-1}}$。线性区方程为 $3\,\mathrm V=62.64V_Y-(13.4\,\mathrm{V^{-1}})V_Y^2$，得 $V_Y=0.04839\,\mathrm V<u$。

![Vₓ 与 Vᵧ 随时间保持恒定](/q/R266/solution-waveforms.zh.svg)

### 附加体效应模型下的内部电容电压

内部电压是 $v_C=V_X-S=V_{GS2}=V_{DS2}$，初值为 $V_0$。若 $M_2$ 初始导通，电容经它放电，$S$ 随之上升。若衬底接地且体结反偏，取 $V_T(S)=V_{T0}+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi})$。由于 $M_2$ 二极管连接，导通时处于饱和区，所以

$$
C_1\frac{dv_C}{dt}
=-\frac{\beta}{2}\big[\max\{v_C-V_T(V_{DD}-v_C),0\}\big]^2.
$$

例如额外取 $\gamma=0.45\,\mathrm{V}^{1/2}$、$\Phi=0.9\,\mathrm V$、$V_0=2.00\,\mathrm V$，由 $v_C=V_T(3\,\mathrm V-v_C)$ 得终值 $1.0348\,\mathrm V$。再取 $C_1=10\,\mathrm{pF}$ 和相同的 $\beta$，积分至 $10\,\mathrm{ns}$ 得 $v_C\approx1.3947\,\mathrm V$。若初始低于阈值，$v_C$ 保持为 $V_0$。这些体效应参数仅用于示例，所求两条波形可直接由两处 KCL 确定。
