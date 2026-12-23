# 详细步骤 - G357

先推导单个饱和区 MOS 晶体管的输入等效电压和电流噪声源（沟道热噪声经 $g_m$ 折算到栅极，直流栅极漏电流的散粒噪声作为栅极电流噪声源），再合并对称差分对的两半电路：两个互不相关的电压噪声源按均方值相加，合成一个与第一个栅极串联的电压发生器，而每个栅极保留各自到地的独立电流发生器。

### 第 1 步 — 单个 MOS 晶体管的输入等效噪声源

在饱和区小信号模型中（忽略闪烁噪声且取 $C_{gs}=0$），单个 MOSFET 包含两个互不相关的内部噪声电流源：漏–源之间的沟道热噪声（谱密度 $\overline{i_d^2}/\Delta f = 4kT\frac{2}{3}g_m$）以及流入栅极的直流栅极漏电流散粒噪声（谱密度 $\overline{i_g^2}/\Delta f = 2qI_G$）。

将栅–源输入端交流短路（$v_{gs}=0$）时，输入等效噪声电压源 $v_{i1}$ 在输出端产生的短路漏极电流为 $g_m v_{i1}$。令其均方谱密度 $g_m^2(\overline{v_{i1}^2}/\Delta f)$ 与沟道热噪声 $\overline{i_d^2}/\Delta f$ 相等，得

$$
\frac{\overline{v_{i1}^2}}{\Delta f} = \frac{\overline{i_d^2}/\Delta f}{g_m^2} = 4kT\,\frac{2}{3g_m} = 4kT\,\frac{2}{3(0.5\ \mathrm{mA/V})} = 4kT\left(\frac{4000}{3}\ \Omega\right) \approx 4kT(1333\ \Omega) \approx 2.21\times 10^{-17}\ \mathrm{V^2/Hz}.
$$

将输入端开路时，MOSFET 的一般输入等效噪声电流谱密度为 $\overline{i_{i1}^2}/\Delta f = 2qI_G + (\omega C_{gs}/g_m)^2(\overline{i_d^2}/\Delta f)$。由于 $C_{gs}=0$，栅极输入导纳 $Y_{\mathrm{in}} = j\omega C_{gs}$ 为零，沟道噪声折算到输入电流的项恒为零，因此仅剩栅极漏电流散粒噪声：

$$
\frac{\overline{i_{i1}^2}}{\Delta f} = 2qI_G.
$$

由于 $\overline{v_{i1}^2}$ 和 $\overline{i_{i1}^2}$ 分别源于沟道热运动和栅极漏电这两种独立物理机制，二者互不相关。

### 第 2 步 — 合并差分对的两半电路

假设两只饱和区 MOS 晶体管 $M_1$ 和 $M_2$ 对称匹配，且由理想（无噪声、输出阻抗无穷大）的尾电流源 $I_{EE}$ 偏置。将每只含噪晶体管替换为一只无噪晶体管加上其各自的输入等效噪声源：栅极 1 处为 $(v_{i1}, i_{i1})$，栅极 2 处为 $(v_{i2}, i_{i2})$。

对公共源极节点列 KCL（$i_{d1} + i_{d2} = 0$）可知，小信号漏极电流仅响应两个栅极电压之差 $v_{g1} - v_{g2}$，即 $i_{d1} = -i_{d2} = \frac{g_m}{2}(v_{g1}-v_{g2})$（即使考虑有限且匹配的 $r_o$ 及有限尾电阻，差分输出电流 $i_{d1} - i_{d2} = g_m(v_{g1} - v_{g2})$ 仍严格只取决于 $v_{g1} - v_{g2}$）。因此，串联在 $M_2$ 栅极的电压噪声源 $v_{i2}$ 等价于在 $M_1$ 栅极串联 $-v_{i2}$。由于 $v_{i1}$ 与 $v_{i2}$ 互不相关且统计特性相同，二者的均方值相加，合并为一个与第一个栅极串联的电压发生器 $\overline{v^2}$：

$$
\frac{\overline{v^2}}{\Delta f} = \frac{\overline{v_{i1}^2}}{\Delta f} + \frac{\overline{v_{i2}^2}}{\Delta f} = 2\cdot 4kT\,\frac{2}{3g_m} = 4kT\left(\frac{8000}{3}\ \Omega\right) \approx 4kT(2.67\ \mathrm{k\Omega}).
$$

用未舍入的等效噪声电阻 $\frac{8000}{3}\ \Omega$ 代入 $4kT = 1.66\times 10^{-20}\ \mathrm{V\cdot C}$，得

$$
\frac{\overline{v^2}}{\Delta f} = (1.66\times 10^{-20}\ \mathrm{V\cdot C})\left(\frac{8000}{3}\ \Omega\right) \approx 4.43\times 10^{-17}\ \mathrm{V^2/Hz},
$$

对应 $\sqrt{\overline{v^2}/\Delta f} \approx 6.65\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$（约 $6.7\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$），在带宽 $\Delta f$ 内即 $\overline{v^2} \approx 4.43\times 10^{-17}\,\Delta f\ \mathrm{V^2}$。

相对地，每个栅极的电流噪声源会在各自栅极所接外部源阻抗上产生噪声电压，因此无法合并到单一输入端，必须留在各自的栅极上。由于 $C_{gs}=0$ 时栅极交流输入电流为零，将 $\overline{i^2}$ 按 [图 1] 接在 $M_1$ 栅极与 $\overline{v^2}$ 右侧之间，其全部噪声电流仍会流经左侧输入端外接的源阻抗：

$$
\frac{\overline{i^2}}{\Delta f} = \frac{\overline{i_{i1}^2}}{\Delta f} = 2qI_G = 2(1.6\times 10^{-19}\ \mathrm{C})(0.1\times 10^{-15}\ \mathrm{A}) = 3.20\times 10^{-35}\ \mathrm{A^2/Hz},
$$

对应 $\sqrt{\overline{i^2}/\Delta f} \approx 5.66\ \mathrm{aA}/\sqrt{\mathrm{Hz}}$（约 $5.7\ \mathrm{aA}/\sqrt{\mathrm{Hz}}$），在带宽 $\Delta f$ 内即 $\overline{i^2} = 3.20\times 10^{-35}\,\Delta f\ \mathrm{A^2}$。

### 第 3 步 — 物理解释与同系列超 β 双极型差分对的比较

作为对照，同系列超 β 双极型差分对（Gray 习题 11.11：$I_{EE}=1\ \mu\mathrm{A}$、$\beta_1=\beta_2=5000$、$r_{b1}=r_{b2}=500\ \Omega$、$kT/q=26\ \mathrm{mV}$，对应 $I_C \approx 0.5\ \mu\mathrm{A}$、$g_m \approx 19.2\ \mu\mathrm{A/V}$、$I_B = 0.1\ \mathrm{nA}$）的输入等效噪声源为 $\overline{v^2}/\Delta f \approx 8.80\times 10^{-16}\ \mathrm{V^2/Hz}$（$\approx 29.7\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$）和 $\overline{i^2}/\Delta f \approx 3.20\times 10^{-29}\ \mathrm{A^2/Hz}$（$\approx 5.66\ \mathrm{fA}/\sqrt{\mathrm{Hz}}$）。与之相比，该 MOS 差分对的电压噪声均方值低约 $20$ 倍（$8.80\times 10^{-16}/4.43\times 10^{-17} \approx 19.9$，均方根电压低约 $4.5$ 倍），因为其 $g_m = 0.5\ \mathrm{mA/V}$ 远大于双极型器件的 $19.2\ \mu\mathrm{A/V}$；电流噪声均方值低六个数量级，因为栅极漏电流 $I_G = 0.1\ \mathrm{fA}$ 比 $0.1\ \mathrm{nA}$ 的基极电流小 $10^6$ 倍。不过在实际 MOS 输入级中，低频下的 $1/f$ 闪烁噪声可能主导 $\overline{v^2}$，而高频下非零的 $C_{gs}$ 也会引入与 $\omega^2 C_{gs}^2$ 成正比的输入电流噪声项。
