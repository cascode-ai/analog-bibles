# 参考答案 - R233

## 参考答案

假设 $V_{in}>V_{THN}=0.7\ \mathrm{V}$ 为恒定直流偏置（若 $V_{in}\le0.7\ \mathrm{V}$，则 $M_1$ 截止，$V_{out}\equiv0$），并采用标准 CMOS 衬底接法（NMOS 源极与衬底接地；PMOS 源极与衬底接 $V_{DD}$）。令 $v=V_{DS1}$、$u=V_{SG2}-|V_{THP}|$、$a=V_{in}-V_{THN}>0$，并按管型取 $\beta_i=\mu_{n,p}C_{ox}(W/L)_i$。

当 $V_{DD}\le |V_{THP}|=0.8\ \mathrm{V}$ 时，$V_{out}=0$。导通后，先按忽略沟道长度调制（$\lambda=0$）的一阶平方律基线求解：

- 由 $V_{DD}=0.8\ \mathrm{V}+v+u$ 和 $I=\beta_2 u^2/2$ 求 $I=I_{D1}=|I_{D2}|$：$v<a$ 时用 $I=\beta_1(av-v^2/2)$，$v\ge a$ 时用 $I_{\rm sat}=\beta_1 a^2/2$。
- 若 $V_{DD}-V_{out}\ge u$，$M_3$ 饱和，电流镜给出 $V_{out}=R_L(\beta_3/\beta_2)I$；否则 $M_3$ 在线性区，满足 $V_{out}/R_L=\beta_3[u(V_{DD}-V_{out})-(V_{DD}-V_{out})^2/2]$。
- 令 $u_s=\sqrt{2I_{\rm sat}/\beta_2}$、$V_{\max}=R_L(\beta_3/\beta_2)I_{\rm sat}$。若 $0\text{–}3\ \mathrm{V}$ 扫到 $V_{DD,\rm flat}=\max(0.8\ \mathrm{V}+a+u_s,\,V_{\max}+u_s)$，$\lambda=0$ 下输出从该点起保持在 $V_{\max}$。

计入表 2.1 的沟道长度调制（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$）后，在双饱和区 $V_{DS1}=V_{DD}-V_{SG2}$ 与 $V_{SD3}=V_{DD}-V_{out}$ 均随 $V_{DD}$ 增大，因此 $V_{out}$ 并不平坦，而是以显著正斜率继续上升（图示示例在 $V_{DD}=3\ \mathrm{V}$ 时，$R_L=10\ \mathrm{k}\Omega$ 达 $0.826\ \mathrm{V}$ 对 $\lambda=0$ 的 $0.603\ \mathrm{V}$，$R_L=30\ \mathrm{k}\Omega$ 达 $2.054\ \mathrm{V}$ 对 $1.809\ \mathrm{V}$）。

![两种示例负载下输出电压随电源电压的变化](/q/R233/solution-transfer.zh.svg)

## 评分说明

- +2：给出约 $0.8\ \mathrm{V}$ 以下的零输出、$M_1$ 在线性区的上升段，以及正确的镜像饱和电平和 $M_1$ 饱和边界（$\lambda=0$ 下平坦，或计入表 2.1 $\lambda$ 后呈正斜率上升均给满分）。说明 $M_3$ 饱和余量（大 $R_L$ 时 $M_3$ 进入线性区）和 $V_{in}>V_{THN}$ 条件更佳。若示例参数使饱和边界落在 $0\text{–}3\ \mathrm{V}$ 以外，工作区条件与电平正确也可。
- +1：饱和电平和导通起点正确，但遗漏饱和边界或给错位置。
- 0：只给出正确的饱和值，或整个扫描范围都取该恒定值。
- -2（当作确定结论时）：认为从零起全程与 $V_{DD}$ 成正比、输出反向变化、$0.8\ \mathrm{V}$ 以下输出非零，或把镜像比写反。
