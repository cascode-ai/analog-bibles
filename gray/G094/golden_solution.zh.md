# 参考答案 - G094

有两个输入电流能得到 $I_{OUT} = 0.1\ \mu\mathrm{A}$：在上升一侧，输入电流为 $I_{IN} \approx 0.103\ \mu\mathrm{A}$（$0.1027\ \mu\mathrm{A}$），对应最小 $W/L > 1.03$（$1.027$）；在峰值特性下降一侧，输入电流为 $I_{IN} \approx 20.8\ \mu\mathrm{A}$（$20.82\ \mu\mathrm{A}$），对应最小 $W/L > 208.2$（$\approx 208$）。通常用于实现 $I_{OUT} \ll I_{IN}$（此处缩小为 $1/208$）的是高电流解；在低电流解处，电阻压降只有 $\approx 1.03\ \mathrm{mV}$，电路几乎表现为 $1{:}1$ 电流镜。

- **传输特性：** MOSFET 栅极电流为零，故 $I_{D1} = I_{IN}$ 且 $V_{GS2} = V_{GS1} - I_{IN}R$。对工作在弱反型区的相同器件，有 $I_{OUT} = I_{IN}\exp[-I_{IN}R/(nV_T)] = I_{IN}\exp(-I_{IN}/I_0)$，其中 $I_0 = nV_T/R = (1.5)(26\ \mathrm{mV})/(10\ \mathrm{k\Omega}) = 39\ \mathrm{mV}/10\ \mathrm{k\Omega} = 3.9\ \mu\mathrm{A}$。该函数在 $I_{IN} = I_0 = 3.9\ \mu\mathrm{A}$ 处达到峰值 $I_{OUT,\max} = I_0/e \approx 1.43\ \mu\mathrm{A}$，因此输出 $0.1\ \mu\mathrm{A}$ 对应两个输入电流解。
- **低电流解：** 求解 $I_{IN} = (0.1\ \mu\mathrm{A})\exp(I_{IN}/3.9\ \mu\mathrm{A})$，得 $I_{IN} \approx 0.1027\ \mu\mathrm{A} \approx 0.103\ \mu\mathrm{A}$（电阻压降 $I_{IN}R \approx 1.03\ \mathrm{mV}$）。
- **高电流解：** 求解 $I_{IN}\exp(-I_{IN}/3.9\ \mu\mathrm{A}) = 0.1\ \mu\mathrm{A}$，即 $I_{IN} = (3.9\ \mu\mathrm{A})\ln(I_{IN}/0.1\ \mu\mathrm{A})$，得 $I_{IN} \approx 20.82\ \mu\mathrm{A} \approx 20.8\ \mu\mathrm{A}$（电阻压降 $I_{IN}R \approx 208\ \mathrm{mV} \approx 5.34\,nV_T$）。
- **最小 $W/L$：** 弱反型条件（$V_{GS} - V_t < 0$）要求两个器件均满足 $W/L > I_D/I_t$。由于 $M_1$ 流过更大的电流 $I_{IN} > I_{OUT}$，这对相同晶体管的下限由 $M_1$ 决定：低电流解要求 $W/L > I_{IN}/I_t \approx 1.027$（$\approx 1.03$），高电流解要求 $W/L > 208.2$（$\approx 208$）；两种情况下 $M_2$ 均只需 $W/L > 1$。

## 评分说明

+2：正确给出两个解及对应的 $W/L$ 下限（$I_{IN} \approx 0.102\text{–}0.104\ \mu\mathrm{A}$ 且 $W/L > 1.03$［或 $\ge 1.03$］；$I_{IN} \approx 20.6\text{–}21.0\ \mu\mathrm{A}$ 且 $W/L > 208.2$［接受 $208\text{–}209$］），或正确求出其中一支的数值并明确指出另一支的存在。+1：只正确求出两支中的一支（含对应 $I_{IN}$ 与 $W/L$）而未提及另一支；或将指数近似为 $1$ 得到 $I_{IN} \approx 0.1\ \mu\mathrm{A}$ 且 $W/L > 1$（或 $\ge 1$）。0：正确写出传输方程但未求解；或正确求出 $I_{IN}$（一支或两支）但漏算最小 $W/L$ 或仅按 $M_2$ 给出 $W/L > 1$。−1：弱反型建模思路正确，但存在明显参数或算术错误（例如遗漏 $n = 1.5$ 导致 $I_0 = 2.6\ \mu\mathrm{A}$）。−2（作为事实断言）：断言无解、误用强反型平方律模型，或电阻压降符号写反导致 $I_{OUT} > I_{IN}$。
