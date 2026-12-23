在理想运放的一个输入端串入两个压控电压源（VCVS）——按 [图 1] 的结构，可直接放在反相输入端（$v_2$）支路中、与 $V_{OS}$ 和 $v_1/\mathrm{CMRR}$ 受控源相邻，并采用相同极性（左 `+` 朝向 $v_2$、右 `−` 朝向理想运放）——其值分别为 $v_{dd}/\mathrm{PSRR}^+$ 和 $v_{ss}/\mathrm{PSRR}^-$，其中 $v_{dd}$ 和 $v_{ss}$（题干记为 $V_{dd}$ 和 $V_{ss}$）分别为 $V_{DD}$ 和 $V_{SS}$ 的小信号变化量。（若改放在同相输入端 $v_1$ 支路中，则极性改为左 `−` 右 `+` 以得到相同的正输出符号。）

![纳入 PSRR+ 与 PSRR- 的非理想运放模型：在反相输入端支路中串入两个折算到输入端的压控电压源](/q/A244/solution-01.zh.svg)

- 当信号输入端接地（$v_1 = v_2 = 0$）、$v_{ss} = 0$，输入为理想零内阻源、输出空载（$R_{out}$ 上无压降），且忽略直流失调、噪声与偏置电流时，由 KVL 得 $v_+ = 0$、$v_- = -v_{dd}/\mathrm{PSRR}^+$，故 $v_{id} = v_+ - v_- = v_{dd}/\mathrm{PSRR}^+$，输出为 $v_{out} = A_v v_{dd}/\mathrm{PSRR}^+$，即 $v_{out}/v_{dd} = A_v/\mathrm{PSRR}^+ = A_{dd}$，恰好再现定义 $\mathrm{PSRR}^+ = A_v/A_{dd}$ 所隐含的电源增益；负电源 $v_{ss}$ 同理给出 $v_{out}/v_{ss} = A_v/\mathrm{PSRR}^- = A_{ss}$。
- 这两个受控源与 $V_{OS}$ 和 $v_1/\mathrm{CMRR}$ 受控源一样折算到输入端。若电源增益为负，可反转受控源极性（或由 $\mathrm{PSRR}^\pm$ 的符号体现）；在开环增益为 $A_v(s)$ 的频域情形下，它们写作 $v_{dd}/\mathrm{PSRR}^+(s)$ 和 $v_{ss}/\mathrm{PSRR}^-(s)$。
- 由叠加原理（理想电压输入、输出空载、略去噪声与偏置电流，并采用 $v_1/\mathrm{CMRR}$ 近似）：$v_{out} \approx A_v\left[v_1 - v_2 + \dfrac{v_1}{\mathrm{CMRR}} + V_{OS} + \dfrac{v_{dd}}{\mathrm{PSRR}^+} + \dfrac{v_{ss}}{\mathrm{PSRR}^-}\right]$。

（等价地，也可以在理想运放输出端、$R_{out}$ 之前串入折算到输出端的受控源 $A_{dd}v_{dd} = (A_v/\mathrm{PSRR}^+)v_{dd}$ 和 $A_{ss}v_{ss} = (A_v/\mathrm{PSRR}^-)v_{ss}$，在带负载和反馈条件下均与输入等效形式等价；但折算到输入端的形式更契合 [图 1] 的模型结构。）

## 评分说明

+2：在任一输入端串入两个受电源控制的压控电压源 $v_{dd}/\mathrm{PSRR}^+$ 和 $v_{ss}/\mathrm{PSRR}^-$（或写作 $V_{dd}/\mathrm{PSRR}^+(s)$、$V_{ss}/\mathrm{PSRR}^-(s)$）（或在理想运放输出端、$R_{out}$ 之前串入等价的输出折算受控源 $A_v v_{dd}/\mathrm{PSRR}^+$、$A_v v_{ss}/\mathrm{PSRR}^-$），并验证该模型能再现 PSRR 的定义。+1：放置位置与比例系数正确，但仅处理了单一电源，或给出两个电源受控源却未按定义加以验证。0：提出加入与电源相关的受控源，但未给出正确的 $1/\mathrm{PSRR}^\pm$ 比例关系（不包括下方明确写反比例的情形）。−2（作为事实断言）：受控源取值为 $v_{dd}\cdot\mathrm{PSRR}$（比例写反），或声称通过改变 $R_{out}$ 或 $R_{id}$ 来模拟 PSRR。
