# 参考答案 - R176

## 参考答案

### 差分电压增益

$|A_v|=g_{m1}/(g_{m3}+1/r_{O1}+1/r_{O3})\approx 2.38\ \mathrm{V/V}$。取 $\lambda=0$ 时为 $2.64\ \mathrm{V/V}$。由表 2.1（$t_{ox}=9\ \mathrm{nm}$，$C_{ox}=3.9\varepsilon_0/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$，$\mu_n C_{ox}\approx 134\ \mu\mathrm{A/V^2}$，$\mu_p C_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$），在 $I_D=I_{SS}/2=0.5\ \mathrm{mA}$ 下，由 $g_m=\sqrt{2\mu C_{ox}(W/L)I_D}$ 得 $g_{m1}=3.66\ \mathrm{mS}$、$g_{m3}=1.386\ \mathrm{mS}$。按常规 CMOS 衬底接法（NMOS 衬底接地、PMOS 衬底接 $V_{DD}$），并对给定尺寸直接采用表 2.1 中的 $\lambda_n=0.1\ \mathrm{V^{-1}}$ 与 $\lambda_p=0.2\ \mathrm{V^{-1}}$，由 $r_O=1/(\lambda I_D)$ 得 $r_{O1}=20\ \mathrm{k}\Omega$、$r_{O3}=10\ \mathrm{k}\Omega$。

### 最小输入共模电平

直流采用平方律，NMOS 衬底接地使 $V_{SB1}=V_P=0.4\ \mathrm{V}$，此时 $V_{ov1}=0.273\ \mathrm{V}$，计入体效应的阈值为 $V_{TH1}=0.786\ \mathrm{V}$。故 $V_{in,CM,min}=V_P+V_{TH1}+V_{ov1}\approx1.46\ \mathrm{V}$（忽略体效应时为 1.37 V）。

### 最大输出摆幅

每个输出的范围约为 $1.18$–$2.20\ \mathrm{V}$，单端峰峰值为 $1.02\ \mathrm{V}$。差分输出可达到 $\pm1.02\ \mathrm{V}$，峰峰值为 $2.04\ \mathrm{V}$。端点由 $V_{\mathrm{out}}=V_{DD}-|V_{THP}|-\sqrt{2I_D/\beta_p}$ 给出，其中 $0\le I_D\le I_{SS}$，$\beta_p=\mu_pC_{ox}(W/L)_3=1.92\ \mathrm{mA/V^2}$。$2.20\ \mathrm{V}$ 是趋于截止时的极限。完全转向之前，导通的 NMOS 所需的饱和下限最高为 $0.853\ \mathrm{V}$，低于输出最低值。

## 评分说明

- +2：增益约为 2.4（取 $\lambda=0$ 时为 2.64；若对 $L_{3,4}=1\ \mu\mathrm{m}$ 按 $\lambda\propto 1/L$ 折算取 $\lambda_p=0.1\ \mathrm{V^{-1}}$、$r_{O3}=20\ \mathrm{k}\Omega$，得 $|A_v|\approx 2.47\ \mathrm{V/V}$ 同样满分），计入体效应的最小输入共模电平约为 1.46 V，且确认摆幅受二极管连接负载限制，每个输出约为 1.18–2.20 V（单端峰峰值约 1 V 或差分峰峰值约 2 V）。
- +1：计算最小输入共模电平时忽略体效应（得 1.37 V），其余正确，或有一处数值小误。
- 0：增益和最小输入共模电平正确，但直接以 $V_{DD}-|V_{THP}|$ 和 $V_{in,CM}-V_{TH1}$ 为摆幅端点（每端约 1.53 V），未检查二极管连接负载可达到的电流。
- -2（当作正确结论给出时）：采用错误的增益公式，例如 $g_{m1}(r_{O1}\parallel r_{O3})\approx24$，认为输出可以到达 $V_{DD}$，或计算最小输入共模电平时漏掉尾电流源所需的 0.4 V。
- 允许采用直流模型 $I_D=\tfrac12\beta V_{ov}^2(1+\lambda V_{DS})$，PMOS 使用 $V_{SD}$ 和电流幅值。该模型给出 $|V_{GS3}|\approx1.44\ \mathrm{V}$、$V_{in,CM,min}\approx1.445\ \mathrm{V}$、增益幅值约 2.25–2.3，及受二极管连接负载限制的单端范围约 1.32–2.20 V（差分峰值约 $\pm0.88\ \mathrm{V}$）。采用同一评分标准。
