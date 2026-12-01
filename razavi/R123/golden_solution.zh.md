$V_Y$ 从 0 开始单调上升，起初很快，随后越来越慢，趋向 $V_Y(\infty) = \min(V_{b1} - V_{TH1},\ V_{b2} - V_{TH2})$；$V_X$ 上升并趋向 $V_{b1} - V_{TH1}$。$C_1$ 只会部分放电。

- $C_1$ 接在 $V_{DD}$（+）与 $Y$（−）之间，两端电压为 $V_{DD}$，因此 $V_Y(0) = 0$。电流沿 $V_{DD} \to M_1 \to M_2 \to Y$ 流动，把节点 $Y$ 向上充电：$C_1\,dV_Y/dt = I$。只有当某个晶体管截止时，电流才会停止。体效应（body effect）：$V_{TH1}$ 按 $V_{SB} = V_X$ 计算，$V_{TH2}$ 按 $V_{SB} = V_Y$ 计算。
- 情形 $V_{b2} - V_{TH2} < V_{b1} - V_{TH1}$：$M_2$ 是起限制作用的器件，它工作在饱和区（saturation region），作为源极跟随器（source follower）给 $C_1$ 充电：$I = \tfrac12\beta_2(V_{b2} - V_Y - V_{TH2})^2$。$V_Y$ 以初始斜率 $I(0)/C_1$ 上升，并渐近地趋于 $V_{b2} - V_{TH2}$，其拖尾由平方律（square law）决定，∝ 1/t（若忽略 $V_{TH2}$ 的变化，$V_Y(t) = V_\infty[1 - 1/(1 + \beta_2V_\infty t/(2C_1))]$，$V_\infty = V_{b2} - V_{TH2}$）。$M_1$（漏极接 $V_{DD}$）是工作在饱和区的跟随器：$V_X = V_{b1} - V_{TH1} - \sqrt{2I/\beta_1}$，随着 $I \to 0$ 上升并趋向 $V_{b1} - V_{TH1}$。若 $X$ 的初始电压低于 $V_{b2} - V_{TH2}$，则 $M_2$ 在开始时会短暂地处于线性区（triode region）。
- 情形 $V_{b1} - V_{TH1} < V_{b2} - V_{TH2}$：$M_1$ 起限制作用（饱和的跟随器）；$M_2$ 处于线性区，$V_{DS}$ 很小，因此 $V_X$ 仅略高于 $V_Y$，两者一起上升并趋向 $V_{b1} - V_{TH1}$。
- 两种情形下都是单调、逐渐饱和的上升（$d^2V_Y/dt^2 < 0$）；$C_1$ 的最终电压为 $V_{DD} - V_Y(\infty)$；亚阈值（subthreshold）导通会使充电以极慢的速度继续。

![计入体效应时情形 A（Vb2 < Vb1）与情形 B（Vb1 < Vb2）的 VX(t) 和 VY(t) 暂态波形](/q/R123/solution-waveforms.zh.svg)
