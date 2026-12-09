# 参考答案 - R193

## 参考答案

记 $I_{SS}$ 为尾管 $M_7$ 的尾电流，$I_N$ 为每只 NMOS 下拉管 $M_3$、$M_4$ 的下拉电流；采用互补轨到轨差分扫描 $V_{in2}=V_{DD}-V_{in1}$（中心为 $V_{in1}=V_{DD}/2$）、输出极性约定 $V_{out}=V_{\mathrm{left}}-V_{\mathrm{right}}$，并采用忽略沟道长度调制与体效应（$\lambda=\gamma=0$）的平方律模型。当 $I_N\ge I_{SS}$ 且余度足够时，曲线为以 $V_{in1}=V_{DD}/2$ 为中心的同相 S 形。$M_1$ 接右侧折叠节点，故 $I_{D6}=I_N-I_{D1}$；$M_2$ 接左侧，故 $I_{D5}=I_N-I_{D2}$。因此 $V_{out}=V_{\mathrm{left}}-V_{\mathrm{right}}=R_D(I_{D2}-I_{D1})$（若取 $V_{out}=V_{\mathrm{right}}-V_{\mathrm{left}}$ 则曲线镜像反号）。

令 $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$、$\beta_p=\mu_pC_{ox}(W/L)_{1,2}$。在饱和换向区 $|\Delta V|\le\sqrt{2I_{SS}/\beta_p}$ 内，
$$V_{out}=\frac{R_D\beta_p}{2}\Delta V\sqrt{4I_{SS}/\beta_p-\Delta V^2}.$$
中心斜率相对 $\Delta V$ 为 $g_{m1}R_D$，相对 $V_{in1}$ 为 $2g_{m1}R_D$，其中 $g_{m1}=\sqrt{\beta_p I_{SS}}$。完全换向时，$V_{in1}$ 低端为 $-R_DI_{SS}$，高端为 $+R_DI_{SS}$。若 $I_N<I_{SS}$，在详细解答列出的条件下，共源共栅管截止可将两端电平限制在 $\pm R_DI_N$。

![下拉管饱和示例的同相差分传输曲线](/q/R193/solution-vout.zh.svg)

## 评分说明

- +2：在 $V_{out}=V_{\mathrm{left}}-V_{\mathrm{right}}$ 约定下给出以等输入为中心的同相 S 形曲线（若显式声明 $V_{out}=V_{\mathrm{right}}-V_{\mathrm{left}}$ 且物理上升/下降输出端分析正确，镜像曲线同样给 +2），端点为 $\pm R_DI_{SS}$ 或在适用条件下为 $\pm R_D\min(I_{SS},I_N)$，中心斜率幅值相对差分输入为 $g_{m1}R_D$，或相对 $V_{in1}$ 为 $2g_{m1}R_D$。识别 PMOS 输入对和 $M_1$ 接右输出的交叉连接。正确分析较小 $I_N$ 的情况可作补充。
- +1：曲线形状、物理输出升降方向和电平正确，但有一处小疏漏（例如遗漏 $V_{in1}$ 横轴上的因子 $2$，或未交代正负极性约定）。
- 0：只有曲线形状正确。
- -2（当作确定结论时）：误读输入极性或折叠连接而画出反相曲线，在通常的 $I_N>I_{SS}$ 情形下仍给出 $\pm R_DI_N$，或将共源共栅小信号增益当作端点电平。
