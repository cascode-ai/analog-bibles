# 详细解答 - R186

### 差分响应

令 $X$、$Y$ 为左右输出，$P$ 为输入对的共源节点，$V_{in}=V_{in1}=V_{in2}$ 为共同输入，从 $0$ 扫到 $V_{DD}$。


令 $I_R=(V_X-V_Y)/R_1$ 为从 $X$ 流向 $Y$ 的电流。两输出节点的电流方程为

$$
I_{D3}=I_{D1}+I_R,\qquad I_{D4}=I_{D2}-I_R,\qquad
I_{D3}-I_{D4}=I_{D1}-I_{D2}+2I_R .
$$

假设 $V_X>V_Y$，则 $I_R>0$。在固定的共同 $V_{GS}$ 下，NMOS 电流随漏极电压单调不减，因此 $I_{D1}\ge I_{D2}$。源极和栅极电压固定时，PMOS 电流随漏极电压单调不增，因此 $I_{D3}\le I_{D4}$。最后一个电流方程却要求 $I_{D3}-I_{D4}>0$，两者矛盾。对换两个输出同样可排除 $V_Y>V_X$。所以在所有工作区均有 $V_X=V_Y$、$I_R=0$，包括两个负载的电流均为理想恒流的情况。


整个扫描范围内，所画的差分输出为 $V_X-V_Y=0$。

![差分输出随共同输入变化的曲线](/q/R186/solution-vout.zh.svg)

### 输出共同电平的检验

输入对截止时，偏置为导通的 PMOS 仅在源漏电压为零时电流为零。此时其源电压为 $V_{DD}$，故两输出均为 $V_{DD}$。输入对导通后，对称解中的支路电流为 $I=I_{D5}/2$。若输入管饱和且尾管在线性区，需联立

$$
I=\tfrac12\beta_n(V_{in}-V_P-V_{THN})^2,\qquad 2I=\beta_5(u_5V_P-V_P^2/2),
$$
其中 $u_5=V_{b1}-V_{THN}$，$\beta_n=\mu_n C_{ox}(W/L)_{1,2}$，$\beta_5=\mu_n C_{ox}(W/L)_5$。若 PMOS 负载在线性区，其电流为 $\beta_p(u_p V_{SD}-V_{SD}^2/2)$，其中 $\beta_p=\mu_p C_{ox}(W/L)_{3,4}$。取反解的较小根得

$$V_{\mathrm{node}}=V_S-\big[u_p-\sqrt{u_p^2-2I/\beta_p}\big],\qquad V_S=V_{DD},\quad u_p=V_S-B,\quad B=V_{b2}+|V_{THP}|.$$

作为平方律示例（$\lambda=0$、$\gamma=0$），取 $V_{DD}=3\ \mathrm{V}$、$V_{THN}=0.7\ \mathrm{V}$、$|V_{THP}|=0.8\ \mathrm{V}$、$V_{b1}=1\ \mathrm{V}$、$\beta_n=2\ \mathrm{mA/V^2}$、$\beta_5=(40/9)\ \mathrm{mA/V^2}$、$\beta_p=(20/9)\ \mathrm{mA/V^2}$。当 $V_{in}=1.00\ \mathrm{V}$ 时，联立两电流式可得 $V_P=0.08236\ \mathrm{V}$、$I=0.04737\ \mathrm{mA}$。取 $V_{b2}=1.9\ \mathrm{V}$，PMOS 饱和边界为 $B=2.7\ \mathrm{V}$。取较小根得 PMOS 源漏压降为 $0.0824\ \mathrm{V}$，故 $V_X=V_Y=2.918\ \mathrm{V}$。由 $V_P<u_5=0.30\ \mathrm{V}$、$V_{\mathrm{node}}>B$ 和 $V_{\mathrm{node}}>V_{in}-V_{THN}$ 验证所用工作区。

若尾管与负载均饱和且电流精确平衡，在尾管余度满足时，输出共同电平可在 $V_{in}-V_{THN}\le V_{\mathrm{node}}\le B$ 内取值。若该区间为空，就必须采用其他工作区。题中未指定的偏置和尺寸使共同电平和相应工作区边界无法唯一确定。
