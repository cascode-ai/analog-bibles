$T \approx 26.0$（$a \approx -2.60\ \mathrm{M\Omega}$，$f = -1/R_2 = -10^{-5}\ \mathrm{S}$）。

- 反馈网络（$R_2$）：$y_{11f} = y_{22f} = 1/R_2 = 10\ \mu\mathrm{S}$，$f = y_{12f} = -1/R_2 = -10^{-5}\ \mathrm{S}$。
- 基本放大器：输入节点电阻为 $R_1\|R_2\|R_i = 200\ \mathrm{k\Omega}\|100\ \mathrm{k\Omega}\|50\ \mathrm{k\Omega} = \frac{200}{7}\ \mathrm{k\Omega} \approx 28.57\ \mathrm{k\Omega}$，且 $v_x = v_+ - v_- = -v_-$；输出端：$a_vv_x$ 经 $R_o$（$1\ \mathrm{M\Omega}$）驱动 $R_2$（$100\ \mathrm{k\Omega}$），分压系数为 $R_2/(R_2 + R_o) = 100/1100 = 1/11 \approx 0.09091$。故 $a = -(\frac{200}{7}\ \mathrm{k\Omega})(1000)(\frac{1}{11}) = -\frac{200}{77}\ \mathrm{M\Omega} \approx -2.597\ \mathrm{M\Omega}$。
- $T = af = \frac{2000}{77} \approx 25.97 \approx 26.0$（闭环增益 $a/(1+T) \approx -96.29\ \mathrm{k\Omega} \approx -96.3\ \mathrm{k\Omega}$，理想值 $1/f = -R_2 = -100\ \mathrm{k\Omega}$；精确节点解为 $-96.26\ \mathrm{k\Omega}$）。这是标准的单向划分，忽略了反馈网络的前馈（feedforward）$y_{21f} = -10\ \mu\mathrm{S}$（与 $y_{21a} = +a_v/R_o = +1\ \mathrm{mS}$ 相比）；若将 $y_{21f}$ 保留在前向项中，则 $a$ 乘以 $0.99$，得 $T = \frac{180}{7} \approx 25.71 \approx 25.7$（对应精确闭环增益 $-96.26\ \mathrm{k\Omega}$）。
- 并非同一个量：受控源 $a_v$ 的回归比（return ratio）（令 $I_i$ 开路并保留全部负载效应）为 $\mathcal{R} = a_v\,\frac{R_1\|R_i}{R_o+R_2+R_1\|R_i} = \frac{2000}{57} \approx 35.1$，等价于 $-y_{12f}y_{21a}/[(y_{11a}+y_{11f})(y_{22a}+y_{22f}) - y_{12f}y_{21f}]$，其中 $R_1$ 计入 $y_{11a}$。它是受控源 $a_v$ 的精确回归比，但不是这里所要求的 $y$ 参数环路增益 $T = af$；两者的差别在于无源（$a_v = 0$）分母中的 $-y_{12f}y_{21f}$ 项，单向二端口划分将其舍弃（即使在 $a$ 中保留 $y_{21f}$，该项也进入 $af$ 的分子而非分母）。

## 评分说明

+2：$T$ = 25–27，且在输入、输出两端口均计入 $R_2$ 的负载效应（单向近似 $25.97$ 或保留 $y_{21f}$ 所得 $25.7$ 均可）。在给出 $af \approx 26$ 的同时额外列出并正确标注回归比 $\approx 35.1$ 不扣分。+1：存在算术笔误，或明确说明省略了一侧的负载效应。0：建立方法正确但结果错误；或正确推导出 $a_v$ 的回归比（$\approx 35.1$）并明确指明其为回归比（含 $y_{12f}y_{21f}$ 项的行列式形式，或在受控源处断开环路）而未给出 $y$ 参数 $af$；或虽推导出 $af \approx 26$ 但随后宣称 $35.1$ 才是正确或“精确”的环路增益。−2（作为事实断言）：断言 $T$ 等于电压串联反馈值（$\approx 66$）或未计入负载效应的 $a_v$ 乘以分压比；或未推导 $af \approx 26$、也未识别回归比与 $af$ 的区别而直接将 $\approx 35.1$ 当作 $y$ 参数 $a\cdot f$ 给出。
