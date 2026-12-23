# 详细步骤 - G421

截止的 MOSFET 没有沟道，因此其栅极与源/漏扩散区之间只有交叠电容（overlap capacitance），每个边缘为每单位宽度 $C_{ol}$。选择器件类型，使其在所连接两个节点的偏置电压下牢靠截止；选择其宽度，使其交叠电容等于 $C_{gd1}=C_{ol}W_1$。

### 第 1 步 — 目标电容

$$
C_n=C_{gd1}=C_{ol}W_1=(0.35\ \mathrm{fF/\mu m})(77\ \mu\mathrm m)=26.95\ \mathrm{fF}\approx27\ \mathrm{fF}.
$$

每个 $C_n$ 连接一个输入栅极（直流约 0 V）与对侧输入管的漏极（直流约 −0.55 V）。

### 第 2 步 — 截止器件的电容

源极与漏极短接且衬底（n 阱）接交流地（$V_{DD}$）时，$C_{gb}$ 旁路到交流地而不会与 $C_n$ 并联，因此栅极到短接源/漏之间只看到两个交叠电容并联：

$$
C_n=C_{gs,\mathrm{ov}}+C_{gd,\mathrm{ov}}=2C_{ol}W_n.
$$

令其等于 $C_{ol}W_1$：

$$
W_n=\frac{W_1}{2}=\frac{77\ \mu\mathrm m}{2}=38.5\ \mu\mathrm m.
$$

交叠电容与 $L$ 无关；采用与 $M_1$ 相同的版图长度 $L=1\ \mu$m 和相同的器件类型，可使交叠区域结构相同，从而 $C_n$ 能随工艺变化跟踪 $C_{gd1}$。

### 第 3 步 — 器件类型与截止检查

采用 PMOS，其栅极接一个输入端（$V_G\approx0\ \mathrm V$），短接的源/漏接对侧漏极节点（$V_S=V_D\approx-0.55\ \mathrm V$），衬底（n 阱）接 $V_{DD}=+1.65\ \mathrm V$：

$$
V_{SG}=V_S-V_G\approx(-0.55\ \mathrm V)-0\ \mathrm V=-0.55\ \mathrm V<|V_{tp}|=0.8\ \mathrm V,
$$

（等价地，$V_{GS}=V_G-V_S\approx+0.55\ \mathrm V>V_{tp}=-0.8\ \mathrm V$）。栅极电位高于源/漏，PMOS 牢靠截止且没有反型层；n 阱接 $V_{DD}$ 既使源/漏–衬底结保持反偏（$V_{BS}=V_{BD}\approx+2.2\ \mathrm V$，体效应还会进一步增大 $|V_{tp}|$），又使 $C_{gb}$ 接到交流地而非与 $C_n$ 并联。

若用栅极接输入的 NMOS，则 $V_{GS}=V_G-V_S\approx0\ \mathrm V-(-0.55\ \mathrm V)=+0.55$ V，仅比 $V_{tn}=0.6$ V 低 50 mV（不计体效应），过于接近导通。若 NMOS 反向连接（栅极接 −0.55 V 的漏极节点、源/漏接 0 V 输入端），则 $V_{GS}\approx-0.55$ V 且可靠截止，但作为不同类型的器件，其交叠电容不能跟踪 PMOS 的 $C_{gd1}$。

### 第 4 步 — 各器件的连接

- $M_{n1}$（PMOS，$W=38.5\ \mu$m，$L=1\ \mu$m）：栅极接 $V_{i1}$；源极和漏极一起接 $M_2$ 的漏极。
- $M_{n2}$（PMOS，$W=38.5\ \mu$m，$L=1\ \mu$m）：栅极接 $V_{i2}$；源极和漏极一起接 $M_1$ 的漏极。
- 衬底：n 阱接 $V_{DD}$，与 $M_1$–$M_2$ 相同。

一种等效的替代方案是 $M_1$ 的完整复制品（$W=77\ \mu$m，$L=1\ \mu$m，n 阱接 $V_{DD}$），栅极与源极一起接输入，漏极接对侧漏极：此时 $C_{gs,\mathrm{ov}}$ 被短路，两节点之间只剩一个交叠电容 $C_{gd,\mathrm{ov}}=C_{ol}W=C_{gd1}$；由于 $V_{SG}=0\ \mathrm V$ 且 $V_{DG}=V_D-V_G\approx-0.55\ \mathrm V$（均低于 $|V_{tp}|=0.8\ \mathrm V$），该器件牢靠截止。
