# 详细步骤 - R292

### 模型与器件参数

采用配图中的饱和区模型。漏极为交流地，独立输入源置零后，栅极经 $R_S=10\ \mathrm{k\Omega}$ 接交流地。一阶计算只保留受控源 $g_m v_{GS}$ 与 $C_{GS}$，并把 1 mA 偏置源视为理想电流源。在这个简化模型中省略体效应、输出电导和其他端口电容。

由 $C_{ox}=\epsilon_{ox}/t_{ox}$ 和题给 $t_{ox}=9$ nm 得 $C_{ox}\simeq3.84\ \mathrm{fF/\mu m^2}$。用饱和平方律估算

$$
g_m=\sqrt{2\mu_n C_{ox}(W/L)I_D}
=\sqrt{2(134\ \mathrm{\mu A/V^2})(100)(1\ \mathrm{mA})}
\simeq5.18\ \mathrm{mS}.
$$

取 $C_{GS}=\tfrac23WLC_{ox}+W C_{GSO}$。表中只给漏侧系数，按对称交叠估算 $C_{GSO}\simeq C_{GDO}$。本征项为 $\tfrac23(50\ \mathrm{\mu m})(0.5\ \mathrm{\mu m})(3.84\ \mathrm{fF/\mu m^2})\simeq64$ fF，交叠项约为 $(50\ \mathrm{\mu m})(0.4\ \mathrm{fF/\mu m})=20$ fF，合计 $C_{GS}\simeq64+20=84\ \mathrm{fF}$。

### 在源极加测试源

<!-- diagram: diagram-01.cir -->

在源极施加测试电压 $V_X$，取流入电路的电流为 $I_X$。令经电容流向栅极的电流为 $I_1$，则

$$
V_X=I_1\left(R_S+\frac{1}{sC_{GS}}\right),\qquad
V_{GS}=-\frac{I_1}{sC_{GS}},\qquad
I_X=I_1-g_mV_{GS}.
$$

最后一式来自源节点 KCL，受控电流的参考方向由漏极指向源极。代入并求比值得

$$
Z_{out}(s)=\frac{1+sR_SC_{GS}}{g_m+sC_{GS}}.
$$

### 求等效电感

从输出阻抗中减去直流电阻，得到

$$
Z_{out}-\frac1{g_m}
=\frac{\left(R_S-1/g_m\right)(C_{GS}/g_m)s}{1+(C_{GS}/g_m)s}.
$$

这与 $R_1\parallel sL=sL/[1+sL/R_1]$ 同形，其中 $R_1=R_S-1/g_m$，$L/R_1=C_{GS}/g_m$。因此配图等效网络的电感，即 $Z_{out}$ 在 $s=0$ 附近展开的 $s$ 项系数，为

$$
L=\frac{C_{GS}}{g_m}\left(R_S-\frac{1}{g_m}\right)
=\frac{84\ \mathrm{fF}}{5.18\ \mathrm{mS}}(10\ \mathrm{k\Omega}-193\ \Omega)
\simeq159\ \mathrm{nH}.
$$

<!-- diagram: diagram-02.cir -->

因为 $R_S>1/g_m$，此系数为正。若只计本征 $C_{GS}=64$ fF，则约为 121 nH。另一种精确表示是 $R_S\parallel(R_x+sL')$。比较系数得 $R_x=R_S/(g_mR_S-1)$、$L'=R_S^2C_{GS}/(g_mR_S-1)\simeq165$ nH。两种网络的端口阻抗相同。

### 省略的小信号元件对结果的影响

若衬底固定在交流地，有限的 $g_{mb}$ 和 $g_o=1/r_O$ 都会增加源极对地电导。令 $C_P$ 为源极直接到交流地的附加电容。在栅极列 KCL，$V_G/R_S + sC_{GD}V_G + sC_{GS}(V_G-V_X)=0$，解得

$$
\frac{V_G}{V_X}=\frac{sR_SC_{GS}}{1+sR_S(C_{GS}+C_{GD})}=sR_SC_{GS}+O(s^2).
$$

在源极列 KCL 得 $I_X = g_m(V_X-V_G) + (g_{mb}+g_o+sC_P)V_X + sC_{GS}(V_X-V_G)$。代入 $V_G/V_X=sR_SC_{GS}+O(s^2)$ 并保留至 $s$ 的一阶项，得

$$
\frac{I_X}{V_X}=(g_m+g_{mb}+g_o)+s(C_{GS}+C_P-g_mR_SC_{GS})+O(s^2)
=G_0\left(1-s\,\frac{g_mR_SC_{GS}-C_{GS}-C_P}{G_0}\right)+O(s^2),
$$

其中 $G_0=g_m+g_{mb}+g_o$。利用 $(1-\epsilon)^{-1}=1+\epsilon+O(\epsilon^2)$ 取倒数，即得

$$
Z_{out}(s)\simeq \frac{1}{G_0}
+s\,\frac{g_m R_SC_{GS}-C_{GS}-C_P}{G_0^2}.
$$

例如，仅补入 $g_o\simeq\lambda I_D=0.1$ mS 时，估算从 159 nH 变为约 153 nH。若衬底为交流地，计算 $g_{mb}=g_m\gamma/(2\sqrt{\Phi+V_{SB}})$（题表 $\Phi=2\Phi_F=0.9\ \mathrm V$、$\gamma=0.45\ \mathrm{V^{1/2}}$）还需知道直流源体电压 $V_{SB}=V_S-V_B$，但题面未给出该偏置。若作示例假设 $V_{SB}=0$，则 $g_{mb}\simeq1.23\ \mathrm{mS}$，低频（亦即精确串并联等效）电感 $C_{GS}(g_mR_S-1)/(g_m+g_{mb})^2$ 降至约 $104\ \mathrm{nH}$（而按教材近似式 $C_{GS}R_S/(g_m+g_{mb})$ 估算则约为 $131\ \mathrm{nH}$）。主解取 $g_{mb}=0$，与配图的简化测试电路一致。
