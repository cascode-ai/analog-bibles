采用平方律模型（$\lambda=0.1\,\mathrm{V}^{-1}$），假设电流源理想、结电流可忽略。令 $\beta=\mu_nC_{ox}W/L$、$V_{ov}=2\,\mathrm V-V_S-V_{TH}(V_S)$，阈值由题给体效应公式决定，$V_{SB}=V_S$。

$$I_X=I_1-\frac{V_{DS}}{R_1},\qquad V_{DS}=V_X-V_S.$$

| 工作区 | 电流与本征跨导 |
|---|---|
| 线性区：$0\le V_{DS}<V_{ov}$ | $I_X=\beta(V_{ov}V_{DS}-V_{DS}^2/2)(1+\lambda V_{DS})$ 下降；$g_m=\beta V_{DS}(1+\lambda V_{DS})$ 上升。 |
| 饱和区：$V_{DS}\ge V_{ov}>0$ | $I_X=\beta V_{ov}^2(1+\lambda V_{DS})/2$ 下降；$g_m=\beta V_{ov}(1+\lambda V_{DS})$，趋势由参数判断。 |
| 截止区：$V_{ov}\le0$ | $I_X=g_m=0$。 |

在 $V_X=0$，仅考虑沟道的模型给出线性区工作和 $0<I_X<I_1$，不一定有 $I_X\approx I_1$。线性区中漏源电压增大，故跨导上升。饱和区若 $g_{ds,B}\le G_1$，则跨导从边界起下降；否则继续上升至 $g_{ds}=G_1$ 的内部峰值，或在扫描提前结束时于扫尾达到最大值。

$$2\,\mathrm V-V_{S,off}=V_{TH}(V_{S,off}),\quad V_{X,off}=1.0918\,\mathrm V+I_1R_1.$$

只有该值不超过 3 V 时扫描才达到截止，$I_X$ 以零斜率趋于零。低输入时 $V_S<0$，需核实结电流和电流源顺从范围；灰区不作定量预测，图中参数仅作示例。

$$\frac{\beta}{2}u_B^2(1+\lambda u_B)+\frac{u_B}{R_1}=I_1,\qquad
u_B=V_{ov,B}=V_{DS,B}>0.$$

$$F=1+\lambda V_{DS},\quad \eta=\frac{dV_{TH}}{dV_S},\quad
D=g_m(1+\eta)+g_{ds}+G_1,\quad G_1=\frac1{R_1},$$
$$\left.\frac{dg_m}{dV_X}\right|_{\mathrm{sat}}
=\frac{\beta(1+\eta)F(g_{ds}-G_1)}{D},\qquad g_{ds}=\frac{\beta\lambda V_{ov}^2}{2}.$$

![模型曲线与适用范围](/q/R013/solution-r013.zh.svg)

## 评分说明

+2：正确写出包含漏源并联支路的 KCL，说明初始电流取决于参数，给出线性区至饱和区的分界、电流下降、按参数判定本征跨导峰值，以及在 $0$ 至 $3\,\mathrm{V}$ 内出现截止的条件。注明模型和低输入端的适用限制。作图参数可自行举例。明确采用忽略体效应的近似时，可得 $V_{S,\mathrm{off}}=1.3\,\mathrm{V}$。

+1：电流和工作区判断正确，但跨导或模型适用性的讨论不完整。

0：虽然电流下降趋势正确，但工作区或源极电压存在实质错误。

−2（明确作为结论）：声称电流随扫描增大、全程 $I_X=I_1$，或错误识别电路接法。缺少结模型与电流源参数时，正偏区间无需给出唯一的物理曲线。
