# 参考答案 - G011

在 $I_C=1\ \mathrm{mA}$ 的正向放大工作点采用混合 π 模型，取 $V_T=26\ \mathrm{mV}$，正偏发射结取 $C_{je}\approx2C_{je0}$。

| 元件 | 模型与数值 |
|---|---|
| $g_m,\ r_\pi$ | $g_m=I_C/V_T=38.5\ \mathrm{mA/V}$，$r_\pi=\beta_0/g_m=2.60\ \mathrm{k\Omega}$ |
| $r_o,\ r_\mu$ | $r_o=1/(\eta g_m)=26.0\ \mathrm{k\Omega}$，$r_\mu=5\beta_0r_o=13.0\ \mathrm{M\Omega}$ |
| $C_\pi$ | $C_\pi=\tau_Fg_m+C_{je}=0.577\ \mathrm{pF}+40\ \mathrm{fF}=0.617\ \mathrm{pF}$ |
| $C_\mu,\ C_{cs}$ | $C=C_0/\sqrt{1+V_R/\psi_0}$，反偏 1 V 时 $C_\mu=5.96\ \mathrm{fF}$，反偏 2 V 时 $C_{cs}=9.29\ \mathrm{fF}$ |
| $r_b,\ r_c,\ r_{ex}$ | 依次为 $200\ \Omega,\ 100\ \Omega,\ 4\ \Omega$ |

三个引线电阻分别连接 B、C、E 与 B′、C′、E′。内部的 $r_\pi\parallel C_\pi$ 接 B′–E′，$r_\mu\parallel C_\mu$ 接 B′–C′，$r_o$ 与从 C′ 指向 E′ 的受控源 $g_mv_1$ 并联，其中 $v_1=v_{B'}-v_{E'}$。$C_{cs}$ 从 C′ 接至交流接地的衬底 S。也可把 $C_{cs}$ 集总在 C 端，$r_cC_{cs}\approx0.93\ \mathrm{ps}$ 对应的频率约为 170 GHz。

![指定偏置下的完整混合 π 等效电路](/q/G011/solution-hybrid-pi.zh.svg)

## 评分说明

- +2：拓扑正确，所有元件数值误差在 ±5% 内。$C_{cs}$ 从 C′ 或外部集电极 C 接到衬底均可，衬底可画成端子 S 或交流地。指出在远低于 $1/(2\pi r_cC_{cs})\approx170\ \mathrm{GHz}$ 时两种接法差别可忽略是正确的。中间线性化若有符号笔误但最终元件正确（例如 $r_\mu$ 接在 B′ 与 C′ 之间），属轻微失误。
- +1：拓扑正确，但一个数值因笔误出错，或漏掉一个寄生元件。
- 0：拓扑正确，但两个或三个数值有误，例如误读 $\eta$，或未按偏置修正结电容。
- −2（明确断言）：拓扑错误，例如用外部 $v_{be}$ 控制 $g_mv_1$，把 $r_\pi/C_\pi$ 或 $r_\mu/C_\mu$ 接到错误的外部节点，或把 $r_o$ 或电流源跨接到错误节点；或因公式错误造成多项数值错误，例如把 $r_\pi$ 写成 $g_m/\beta_0$、把 $C_b$ 写成 $\tau_F/g_m$ 或把 $r_o$ 写成 $\eta/g_m$。
