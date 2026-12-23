$I_{SS} \propto 1/\mu \propto T^{3/2}$，即在 $T = 300\ \mathrm{K}$ 时相对 TC 为 $+1.5/T = +5\times10^{-3}\ \mathrm{K}^{-1} = +0.5\,\%/\mathrm{K}$（$+5000\ \mathrm{ppm/K}$）。
- 对于工作在饱和区的平衡平方律差分对（忽略沟道长度调制），$g_m = \sqrt{2\mu C_{ox}(W/L)(I_{SS}/2)} = \sqrt{\mu C_{ox}(W/L)I_{SS}}$。要使 $g_mR_D$ 与温度无关，$\mu I_{SS}$ 必须恒定，因此 $I_{SS} \propto 1/\mu \propto T^{3/2}$，且在 $300\ \mathrm{K}$ 时 $(1/I_{SS})(\partial I_{SS}/\partial T) = +3/(2T) = +0.5\,\%/\mathrm{K}$。
- 电路：恒定 $g_m$ 偏置，也称 $\beta$ 倍增器（$\beta$-multiplier）偏置。它由工作在饱和区、宽长比分别为 $(W/L)_N$ 和 $K(W/L)_N$（$K > 1$）的两个 NMOS 器件、相同的 1:1 PMOS 电流镜，以及接在较宽 NMOS 源极的电阻 $R_S$ 构成，忽略体效应和沟道长度调制时产生的电流为 $I = \dfrac{2}{\mu_nC_{ox}(W/L)_NR_S^2}\left(1 - \dfrac{1}{\sqrt K}\right)^2 \propto 1/\mu_n$。把这一电流镜像到尾电流源（采用与差分对同类型的 NMOS 器件）。这样差分对的 $g_m$ 就等于（常数）$/R_S$，因此 $g_mR_D \propto R_D/R_S$：若 $R_S$ 的 TC 为零，则增益 TC 为零；即使电阻有 TC，只要 $R_S$ 与 $R_D$ 采用同一种材料，增益 TC 也为零。
- 更粗略的 / 室温近似方案：纯与绝对温度成正比（PTAT）的电流（$\propto T$，$300\ \mathrm{K}$ 时 TC 为 $+1/T \approx +0.33\,\%/\mathrm{K}$）只能部分跟踪（把增益 TC 减小到原来的三分之一，即 $-0.083\,\%/\mathrm{K}$）；将 PTAT 电流与超线性分量按比例叠加（例如在 $300\ \mathrm{K}$ 时等比例叠加 PTAT 与 PTAT²），或用 PTAT 电流减去恒定/CTAT 电流（例如 $I_{\mathrm{PTAT}} - I_{\mathrm{const}}$ 且 $300\ \mathrm{K}$ 时取 $I_{\mathrm{const}} = I_{\mathrm{PTAT}}/3$），即可在 $300\ \mathrm{K}$ 处精确匹配 $+0.5\,\%/\mathrm{K}$ 的 TC，并在室温附近紧密近似 $T^{3/2}$。

## 评分说明

+2：由 $g_m = \sqrt{\mu C_{ox}(W/L)I_{SS}}$ 推导出 $I_{SS} \propto 1/\mu \propto T^{3/2}$（在 $300\ \mathrm{K}$ 时相对 TC 为 $+1.5/T = +0.5\,\%/\mathrm{K}$ 或 $+5000\ \mathrm{ppm/K}$），并设计出以下两类电路之一：（1）产生与 $1/\mu$ 成正比电流的电路，典型方案为恒定 $g_m$（$\beta$ 倍增器）偏置，满足 $K > 1$ 且 $R_S$ 接在较宽 NMOS 源极（理想情况下与 $R_D$ 匹配），再镜像至尾电流源；（2）结构明确且定量证明在 $300\ \mathrm{K}$ 处达到 $+1.5/T = +0.5\,\%/\mathrm{K}$ 相对 TC 的近似电路（例如 $300\ \mathrm{K}$ 时等比例的 PTAT + PTAT² 叠加，或按比例设计的 PTAT 减恒定/CTAT 电流）。

+1：正确得出尾电流的温度要求（$I_{SS} \propto T^{3/2}$，$300\ \mathrm{K}$ 时 $+0.5\,\%/\mathrm{K}$），并提出纯 PTAT 电流作为粗略近似（指出 $T$ 与 $T^{3/2}$ 或 $+0.33\,\%/\mathrm{K}$ 与 $+0.5\,\%/\mathrm{K}$ 的差异）；或正确提出并分析恒定 $g_m$ 偏置电路但未推导出 $T^{3/2}$ 指数或数值 TC；或推导正确但偏置电路存在轻微尺寸/镜像疏漏（例如未说明 $K > 1$）。

0：正确得出所需的温度依赖关系，但未给出电路、仅试探性给出不合适的电路，或未检验回路 KVL 就将 $R_S$ 误接在较窄 NMOS 源极（导致无非零偏置解）。

-2（作为事实断言）：存在基本符号、指数或器件模型错误，例如认为尾电流应随温度降低、得出 $I_{SS} \propto T^{3/4}$（忽略了 $I_{SS}$ 上的平方根）、将零 TC（带隙基准导出）尾电流作为答案，或对平方律 MOSFET 误用 $g_m \propto \mu I_{SS}$。
