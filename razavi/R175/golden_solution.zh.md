# 参考答案 - R175

假设所有晶体管均处于饱和区，并按教材第 4 章常规小信号模型忽略 $M_1$–$M_4$ 的沟道长度调制与体效应（仅用 $\lambda$ 求 $R_{SS}$），共模抑制比约为 $2.19\times10^3$，即 $66.8\ \mathrm{dB}$。

- 由表 2.1（$U_{On}=350\ \mathrm{cm^2/V/s}$，$U_{Op}=100\ \mathrm{cm^2/V/s}$，$t_{ox}=9\ \mathrm{nm}$）得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$，从而 $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$。每支电流为 $I_{SS}/2=0.25\ \mathrm{mA}$。由 $g_m=\sqrt{2\mu C_{ox}(W/L)I_D}$ 得 $g_{m1}=2.59\ \mathrm{mS}$。二极管连接负载的电阻为 $R_3=1/g_{m3}=1.614\ \mathrm{k}\Omega$、$R_4=1/g_{m4}=1.539\ \mathrm{k}\Omega$。两者的差值 $\Delta R=R_3-R_4=75.1\ \Omega$，约为平均值的 4.8%。尾电流源电阻为 $R_{SS}=1/(\lambda I_{SS})=20\ \mathrm{k}\Omega$。
- 对差分输出，差模输入对应的增益幅值为 $|A_{DM}|=g_{m1}(R_3+R_4)/2=4.08$，共模输入对应的增益幅值为 $|A_{CM-DM}|=g_{m1}\Delta R/(1+2g_{m1}R_{SS})=1.86\times10^{-3}$。
- $\mathrm{CMRR}=|A_{DM}|/|A_{CM-DM}|$。

## 评分说明

- +2：结果为 2,000–2,400（约 66–67.6 dB），根据等电流时 $g_m\propto\sqrt W$ 得到约 4.8% 的负载电阻失配，并取 $R_{SS}=20\ \mathrm{k}\Omega$。
- +1：将负载电阻失配取为 10%（共模抑制比约为 1,050–1,100），其余推理正确，或有一处小误。
- 0：求解结构正确，但数值有重大错误。
- -2（当作正确结论给出时）：认为 $M_4$ 多流过 10% 的电流、共模抑制比为无穷大，或漏掉尾电流源因子 $1+2g_{m1}R_{SS}$。
