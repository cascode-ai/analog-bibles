# 详细步骤 - A270

基准电流由串联在两电源之间的二极管连接晶体管 M9 和 M8 决定；两管流过相同的直流电流，因此它们过驱动电压的比值由各自的跨导参数和宽长比确定，而两者的过驱动电压之和等于总电源电压减去两个阈值电压的绝对值。M5 和 M7 再按宽长比镜像 $I_8$。所有器件均工作在饱和区，采用平方律模型 $i_D = \frac{K'}{2}S\,V_{ov}^2$（其中 $S = W/L$ 为宽长比，$V_{ov} = |V_{GS}| - |V_T|$ 为过驱动电压），并忽略沟道长度调制与体效应。

### 第 1 步 — 两个二极管中的电流相等

由于 $V_{DD} - V_{SS} = 1.5\ \mathrm{V} - (-1.5\ \mathrm{V}) = 3\ \mathrm{V} > V_{TN} + |V_{TP}| = 1.4\ \mathrm{V}$，两只二极管连接的增强型晶体管均导通。栅漏短接使 M8 满足 $V_{DS8} = V_{GS8} > V_{GS8} - V_{TN}$、M9 满足 $V_{SD9} = V_{SG9} > V_{SG9} - |V_{TP}|$，因此两者必然工作在饱和区。取 $S_8 = S_9 = 1$、$V_{ov8} = V_{GS8} - V_{TN}$、$V_{ov9} = V_{SG9} - |V_{TP}|$，令两管漏极电流相等可得

$$
I_8 = \frac{K'_P}{2}S_9 V_{ov9}^2 = \frac{K'_N}{2}S_8 V_{ov8}^2
\;\Rightarrow\;
V_{ov9} = \sqrt{\frac{K'_N S_8}{K'_P S_9}}\,V_{ov8} = \sqrt{\frac{110}{50}}\,V_{ov8} \approx 1.4832\,V_{ov8}.
$$

### 第 2 步 — 偏置支路的 KVL

两个栅源电压共同分担总电源电压：

$$
V_{SG9} + V_{GS8} = V_{DD} - V_{SS} = 3\ \mathrm{V}
\;\Rightarrow\;
V_{ov9} + V_{ov8} = 3\ \mathrm{V} - 0.7\ \mathrm{V} - 0.7\ \mathrm{V} = 1.6\ \mathrm{V}.
$$

将第 1 步的比例关系代入 KVL 方程，得

$$
V_{ov8} = \frac{1.6\ \mathrm{V}}{1 + \sqrt{110/50}} \approx 0.6443\ \mathrm{V} \quad (V_{GS8} = V_{TN} + V_{ov8} \approx 1.344\ \mathrm{V}),
$$

$$
V_{ov9} = 1.6\ \mathrm{V} - 0.6443\ \mathrm{V} \approx 0.9557\ \mathrm{V} \quad (V_{SG9} = |V_{TP}| + V_{ov9} \approx 1.656\ \mathrm{V}).
$$

### 第 3 步 — 偏置电流与镜像电流

使用未舍入的过驱动电压 $V_{ov8} \approx 0.64432\ \mathrm{V}$ 代入 M8（并用 M9 校核：$\frac{50\ \mu\mathrm{A/V^2}}{2}(1)(0.95568\ \mathrm{V})^2 = 22.83\ \mu\mathrm{A}$）：

$$
I_8 = \frac{K'_N}{2}S_8 V_{ov8}^2 = (55\ \mu\mathrm{A/V^2})(1)(0.64432\ \mathrm{V})^2 \approx 22.83\ \mu\mathrm{A} \approx 22.8\ \mu\mathrm{A}.
$$

由于 M5（$S_5 = 2$）与 M7（$S_7 = 10$）和 M8 共享同一栅源电压 $V_{GS8}$，且均处于饱和区并忽略沟道长度调制，它们的电流直接与宽长比 $S$ 成正比：

$$
I_5 = \frac{S_5}{S_8}I_8 = 2(22.83\ \mu\mathrm{A}) \approx 45.7\ \mu\mathrm{A},
\qquad
I_7 = \frac{S_7}{S_8}I_8 = 10(22.83\ \mu\mathrm{A}) \approx 228\ \mu\mathrm{A}.
$$

### 第 4 步 — 与运放其余部分的一致性校核

在差分输入平衡时（$I_3 = I_4 = I_5/2 = I_8$），晶体管尺寸满足 $S_6/S_4 = 100/10 = 10 = 2S_7/S_5$，因此 M6 在 $V_{SG6} = V_{SG4} = V_{SG3}$ 下流过 $I_6 = (S_6/S_4)I_4 = 10(I_5/2) = I_7$，满足零系统失调条件，使 M6 和 M7 均保持在饱和区。
