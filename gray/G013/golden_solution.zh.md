# 参考答案 - G013

提取出的器件参数：$\tau_F \approx 147$ ps，$C_{je} \approx 4.38$ pF，$V_A = 50$ V，$C_{\mu0} \approx 0.657$ pF，$C_{cs0} \approx 4.38$ pF。$V_{CB} = 2$ V 时 $C_\mu \approx 0.305$ pF；$V_{CS} = 15$ V 时 $C_{cs} \approx 0.824$ pF。

| $I_C$ | $g_m$ | $r_\pi$ | $r_o$ | $r_\mu$ | $C_\pi = \tau_Fg_m + C_{je}$ |
|---|---|---|---|---|---|
| 0.1 mA | 3.85 mA/V | 26 kΩ | 500 kΩ | 250 MΩ | 0.57 + 4.38 = 4.95 pF |
| 1 mA | 38.5 mA/V | 2.6 kΩ | 50 kΩ | 25 MΩ | 5.67 + 4.38 = 10.05 pF |
| 5 mA | 192 mA/V | 520 Ω | 10 kΩ | 5 MΩ | 28.3 + 4.38 = 32.7 pF |

三种电流下均有：$r_b = 100\ \Omega$，$r_c = 100\ \Omega$，$C_\mu = 0.305$ pF，$C_{cs} = 0.824$ pF（$r_{ex}$ 未给出，取为零）。拓扑：B – $r_b$ – B′；B′–E 之间接 $r_\pi \parallel C_\pi$；B′–C′ 之间接 $r_\mu \parallel C_\mu$；$g_mv_1$ 从 C′ 指向 E，并与 $r_o$ 并联，其中 $v_1=v_{B'}-v_E$；C′–C 之间接 $r_c$；C′ 与衬底之间接 $C_{cs}$。

采用正向放大区模型，取 $V_T=26$ mV，并在测量电流范围内将 $\tau_F$ 视为常数。在 10 V 下用 $1/g_m=V_T/I_C$ 拟合 $\tau_T=1/(2\pi f_T)=\tau_F+(C_{je}+C_\mu)/g_m$，斜率 $(265.3-159.2)\ \mathrm{ps}/[(26-2.6)\ \Omega]=4.53$ pF 即 $C_{je}+C_\mu$，截距为 147.4 ps。减去 0.15 pF 得 $C_{je}$。两种反偏结电容均按 $C(V_R)/C(10\ \mathrm{V})=\sqrt{(\psi_0+10\ \mathrm{V})/(\psi_0+V_R)}$ 换算。

电流相关元件用 $g_m=I_C/V_T$、$r_\pi=\beta_0/g_m$、$r_o=V_A/I_C$、$r_\mu=5\beta_0r_o$ 计算，其中 $V_A=r_oI_C$ 由实测偏置求得。

![I_C = 0.1、1 与 5 mA 时的完整混合 π 小信号等效电路](/q/G013/solution-hybrid-pi.zh.svg)

## 评分说明

- +2：从两个 $f_T$ 测量点正确提取 $\tau_F$（140–155 ps）和 $C_{je}$（4.2–4.6 pF），把 $C_\mu$ 与 $C_{cs}$ 换算到新偏置（约 0.30 pF 与 0.82 pF），三组 $g_m$、$r_\pi$、$r_o$、$r_\mu$ 和 $C_\pi$ 的误差都在 ±5% 内。
- +1：一处失误，或提取时忽略 $C_\mu$（得 $C_{je}\approx4.53$ pF，使 $C_\pi$ 各高约 0.15 pF）。若其他部分正确，将 $C_{cs}$ 由外部端子 C（位于 $r_c$ 外侧）接至衬底也给 +1；这是分布式集电极电阻的另一种集总近似，属于轻微模型差异。
- 0：$g_m$、$r_\pi$、$r_o$、$r_\mu$ 正确，但错误提取 $\tau_F$ 或 $C_{je}$ 导致 $C_\pi$ 错误（例如忽略 $C_{je}$ 并以单点 $1/(2\pi f_T)$ 作为 $\tau_F$），或仍沿用 10 V 时的 $C_\mu$ 和 $C_{cs}$。
- −2（明确断言）：认为 $C_\pi$ 不随电流改变、$r_o$ 不按 $1/I_C$ 缩放、拓扑有误（例如 $C_\mu$ 或 $r_\mu$ 未接在 B′ 与 C′ 之间、缺少或错放 $g_mv_1$ 或 $r_o$、漏画或错放 $r_b/r_c$），或使用错误公式（例如 $r_\pi=g_m/\beta_0$、$C_b=\tau_F/g_m$）。
