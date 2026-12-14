# 详细步骤 - R294

### 合并两只晶体管的支路

两只晶体管的源极均为交流地。公共栅压 $V_A$ 升高会使 NMOS 吸取更多电流、PMOS 提供更少电流，两项变化都表现为共漏节点 D 的流出电流，所以受控电流为 $G_mV_A$，其中 $G_m=g_{m1}+g_{m2}$。两只输出电阻均从 D 接交流地，因此 $R=r_{O1}\parallel r_{O2}$。

<!-- diagram: diagram-01.cir -->

### 求端口驱动点阻抗

在端口施加测试电压 $V_x$，取流入的电流为 $I_x$。栅极支路无小信号电流，因而

$$
V_x=V_A+\frac{I_x}{sC_1},\qquad
V_D=V_A-\frac{I_x}{sC_2},\qquad
I_x=G_mV_A+\frac{V_D}{R}.
$$

将中间一式代入末式，得 $I_x[1+1/(RsC_2)]=(G_m+1/R)V_A$。于是

$$
Z_{in}=\frac{1}{sC_1}+\frac{1}{sC_2(1+G_mR)}+\frac{R}{1+G_mR},
\qquad G_m=g_{m1}+g_{m2},\quad R=r_{O1}\parallel r_{O2}.
$$

含 $C_2$ 的项相当于串联电容 $(1+G_mR)C_2$。在此模型的高频极限，两只输入电容趋于短路，剩余输入电阻为 $R/(1+G_mR)$。
