# 详细步骤 - A244

PSRR 比较的是从差分信号输入端到输出的小信号增益与从电源到输出的小信号增益。与 [图 1] 中的输入失调电压 $V_{OS}$ 和 CMRR 受控源 $v_1/\mathrm{CMRR}$ 一样，每条电源耦合路径都可以用一个折算到输入端的压控电压源（VCVS）表示，其值乘以开环增益 $A_v(s)$ 即可再现该电源变化引起的输出响应。下面由定义求出所需电源增益，按一致的极性把两个受控源纳入 [图 1] 的模型中，并逐项核对。

### 第 1 步 — 由定义得到的电源增益

记小信号输出电压为 $v_{out}$（题干记为 $V_o$），差分输入为 $v_{in} = v_1 - v_2$，$V_{DD}$、$V_{SS}$ 的小信号变化量为 $v_{dd}$、$v_{ss}$（题干记为 $V_{dd}$、$V_{ss}$）。当信号输入接地（$v_1 = v_2 = 0$，即 $v_{in} = 0$）且 $v_{ss} = 0$ 时，设 $A_{dd}(s) = v_{out}/v_{dd}$ 为正电源到空载输出的小信号增益，$A_v(s) = v_{out}/v_{in}\big|_{v_{dd}=v_{ss}=0}$ 为差模开环电压增益。由题给定义得

$$
\mathrm{PSRR}^+(s)=\frac{v_{out}/v_{in}\ (v_{dd}=0)}{v_{out}/v_{dd}\ (v_{in}=0)}=\frac{A_v(s)}{A_{dd}(s)}
\quad\Rightarrow\quad A_{dd}(s)=\frac{A_v(s)}{\mathrm{PSRR}^+(s)}.
$$

同理，对于负电源（$v_{dd} = 0$、$v_1 = v_2 = 0$），

$$
\mathrm{PSRR}^-(s)=\frac{v_{out}/v_{in}\ (v_{ss}=0)}{v_{out}/v_{ss}\ (v_{in}=0)}=\frac{A_v(s)}{A_{ss}(s)}
\quad\Rightarrow\quad A_{ss}(s)=\frac{A_v(s)}{\mathrm{PSRR}^-(s)}.
$$

### 第 2 步 — 折算到输入端的电源受控源与极性

在 [图 1] 中，$v_1/\mathrm{CMRR}$ 与 $V_{OS}$ 均串联在反相输入端（$v_2$）支路中，极性为左 `+`（朝向 $v_2$）、右 `−`（朝向理想运放反相端）。沿用完全相同的约定，在 $v_2$ 支路中与 $V_{OS}$ 和 $v_1/\mathrm{CMRR}$ 相邻处串入两个压控电压源：

$$
\frac{v_{dd}}{\mathrm{PSRR}^+}\qquad\text{和}\qquad\frac{v_{ss}}{\mathrm{PSRR}^-},
$$

两者均取左 `+`、右 `−` 极性（若改串在同相输入端 $v_1$ 支路中，则取左 `−`、右 `+` 极性以得到相同的正输出符号）。

![纳入 PSRR+ 与 PSRR- 的非理想运放模型：在反相输入端支路中串入两个折算到输入端的压控电压源](/q/A244/solution-01.zh.svg)

若实际电源增益 $A_{dd}$ 或 $A_{ss}$ 为负，可反转对应受控源的极性（或把符号计入 $\mathrm{PSRR}^\pm$ 中）。若要描述随频率变化的电源抑制特性，增益取 $s$ 域传递函数，两个受控源即写作 $v_{dd}/\mathrm{PSRR}^+(s)$ 和 $v_{ss}/\mathrm{PSRR}^-(s)$。

### 第 3 步 — 与定义核对

对修改后的模型施加小信号 PSRR$^+$ 测试条件：两个信号输入端通过理想零内阻接地（$v_1 = v_2 = 0$），令 $v_{ss} = 0$，输出端空载（$R_{out}$ 无压降），并在小信号叠加分析中将直流失调、噪声及偏置电流置零。由于 $v_1 = 0$，CMRR 受控源 $v_1/\mathrm{CMRR} = 0$，沿两条输入支路列 KVL 得

$$
v_+ = 0,\qquad v_- = -\frac{v_{dd}}{\mathrm{PSRR}^+}
\quad\Rightarrow\quad v_{id} = v_+ - v_- = \frac{v_{dd}}{\mathrm{PSRR}^+}.
$$

因此理想运放输出为

$$
v_{out}=A_v\,v_{id}=A_v\frac{v_{dd}}{\mathrm{PSRR}^+}\quad\Rightarrow\quad \frac{v_{out}}{v_{dd}}=\frac{A_v}{\mathrm{PSRR}^+}=A_{dd},
$$

由此 $\dfrac{v_{out}/v_{in}\ (v_{dd}=0)}{v_{out}/v_{dd}\ (v_{in}=0)} = \dfrac{A_v}{A_{dd}} = \mathrm{PSRR}^+$，与第 1 步完全一致。令 $v_{dd} = 0$ 并施加 $v_{ss}$ 时同理得 $v_- = -v_{ss}/\mathrm{PSRR}^-$、$v_{out}/v_{ss} = A_v/\mathrm{PSRR}^- = A_{ss}$，同样再现 $\mathrm{PSRR}^-$。

### 第 4 步 — 完整的小信号模型与输出折算等价形式

在 $v_1$、$v_2$ 为理想电压源、输出空载且略去噪声（$e_n^2, i_n^2$）与偏置电流（$I_{B1}, I_{B2}$）的条件下，由理想运放输入端的 KVL 可得

$$
v_+ = v_1,\qquad v_- = v_2 - \frac{v_1}{\mathrm{CMRR}} - V_{OS} - \frac{v_{dd}}{\mathrm{PSRR}^+} - \frac{v_{ss}}{\mathrm{PSRR}^-},
$$

从而由叠加原理（沿用图中 CMRR 源 $v_1/\mathrm{CMRR} \approx v_{cm}/\mathrm{CMRR}$ 的近似）得

$$
v_{out}\approx A_v\Big[v_1-v_2+\frac{v_1}{\mathrm{CMRR}}+V_{OS}+\frac{v_{dd}}{\mathrm{PSRR}^+}+\frac{v_{ss}}{\mathrm{PSRR}^-}\Big].
$$

等价地，也可在理想运放输出端且位于 $R_{out}$ **之前**串入两个折算到输出端的压控电压源 $A_{dd}v_{dd} = (A_v/\mathrm{PSRR}^+)v_{dd}$ 和 $A_{ss}v_{ss} = (A_v/\mathrm{PSRR}^-)v_{ss}$；无论在带负载还是负反馈条件下，其传递特性均与输入折算模型完全等价，但折算到输入端的形式与 [图 1] 的结构更为一致。
