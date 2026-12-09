# 参考答案 - R177

## 参考答案

### 差分电压增益

直接采用表 2.1 的 Level 1 固定参数 $\lambda_p=0.2\ \mathrm{V^{-1}}$ 时，$|A_v|=g_{m1}(r_{O1}\parallel r_{O3})\approx24.4\ \mathrm{V/V}$。静态平衡时各饱和支路及由 $V_b$ 偏置的 PMOS 电流源负载均流过 $I_D=I_{SS}/2=0.5\ \mathrm{mA}$。由表 2.1 换算得 $\mu_nC_{ox}\approx134\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}\approx38.4\ \mu\mathrm{A/V^2}$，故 $g_{m1}=\sqrt{2\mu_nC_{ox}(W/L)_1 I_D}=3.66\ \mathrm{mS}$，$r_{O1}=1/(\lambda_n I_D)=20\ \mathrm{k}\Omega$，$r_{O3}=1/(\lambda_p I_D)=10\ \mathrm{k}\Omega$。若按 $\lambda_p\propto1/L$ 从 $L=0.5\ \mu\mathrm{m}$ 换算至 $L=1\ \mu\mathrm{m}$（$\lambda_p=0.1\ \mathrm{V^{-1}}$），则 $r_{O3}=20\ \mathrm{k}\Omega$，$|A_v|\approx36.6\ \mathrm{V/V}$。

### 最小输入共模电平

直流采用平方律并按标准 CMOS 衬底接法（NMOS 衬底接地，PMOS 衬底接 $V_{DD}$），在 $V_P=V_{SB1}=0.4\ \mathrm{V}$ 时，计入体效应的阈值为 $V_{TH1}=0.786\ \mathrm{V}$，NMOS 过驱动电压为 $V_{ov1}=0.273\ \mathrm{V}$。故 $V_{in,CM,min}=V_P+V_{TH1}+V_{ov1}\approx1.46\ \mathrm{V}$（忽略体效应时为 1.37 V）。

### 最大输出摆幅

用平衡偏置估算饱和余量，NMOS 决定下限 $V_P+V_{ov1}=0.673\ \mathrm{V}$，固定偏置的 PMOS 决定上限 $V_{DD}-V_{ov3}=2.278\ \mathrm{V}$，其中 $V_{ov3}=\sqrt{2I_D/[\mu_pC_{ox}(W/L)_3]}=0.722\ \mathrm{V}$。单端范围的峰峰值为 $1.61\ \mathrm{V}$。若将输出共模维持在该范围的中点附近（$1.48\ \mathrm{V}$），对应的对称差分摆幅约为 $3.21\ \mathrm{V}$ 峰峰值。

## 评分说明

- +2：按表 2.1 固定 $\lambda_p=0.2\ \mathrm{V^{-1}}$ 得增益约为 24.4（±5%），或明确按 $\lambda_p\propto1/L$ 换算（$L=1\ \mu\mathrm{m}$ 取 $\lambda_p=0.1\ \mathrm{V^{-1}}$）得增益约为 36.6（±5%）；$V_{in,CM,min}$ 约为 1.46 V；单端摆幅约为 1.6 V 峰峰值（或差分约 3.2 V 峰峰值）。
- +1：计算最小输入共模电平时忽略体效应（得 1.37 V，摆幅上下限不变），或有一处小误。
- 0：三问答对两问。
- -2（当作正确结论给出时）：用 $g_{m1}/g_{m3}$ 求增益，将 $V_{DD}$ 或 $V_{DD}-|V_{THP}|$ 作为输出上限，或用 $\mu_nC_{ox}$ 计算 PMOS 的过驱动电压。
