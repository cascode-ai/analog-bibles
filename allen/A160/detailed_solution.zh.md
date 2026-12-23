# 详细步骤 - A160

把每个晶体管的噪声表示为与其栅极串联的互不相关电压源 $\overline{v_{ni}^2}$，将输出节点 $v_{\text{out}}$ 交流短路到地，求各噪声源送入该短路的短路输出噪声电流 $i_o$（规定正方向为**流出** $v_{\text{out}}$ 进入交流地，即 $i_o = i_{sd7} - i_{d2} - i_{d4}$）。将总短路输出均方噪声电流 $\overline{i_{to}^2}$ 除以差分短路跨导 $G_m = i_o/v_{in}$ 的平方，即得等效输入噪声 $\overline{v_{eq}^2}$。

### 第 1 步 — 直流偏置电流与参考跨导

所有晶体管的宽长比均为 $W/L = 100\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ 且工作在饱和区。在直流偏置分析中忽略沟道长度调制效应，二极管连接的 M9 中的 $100\ \mu\mathrm{A}$ 基准电流被 M8、M6、M7 等比例复制，M8 流入二极管连接管 M10 的电流又被 M5 复制：

$$
I_{D9} = I_{D8} = I_{D6} = I_{D7} = I_{D10} = I_{D5} = 100\ \mu\mathrm{A}.
$$

匹配的输入对 M1–M2 平均分担尾电流，故 $I_{D1} = I_{D2} = 50\ \mu\mathrm{A}$。对节点 A（M1、M3、M6 的漏极）列 KCL 得 $I_{D3} = I_{D6} - I_{D1} = 100\ \mu\mathrm{A} - 50\ \mu\mathrm{A} = 50\ \mu\mathrm{A}$，再由匹配电流镜得 $I_{D4} = I_{D3} = 50\ \mu\mathrm{A}$（在输出端满足 $I_{D7} = I_{D2} + I_{D4} = 100\ \mu\mathrm{A}$）。

施加小信号差分输入 $v_{in} = v_1 - v_2$（$v_1 = v_{in}/2$，$v_2 = -v_{in}/2$）时，公共源极节点因对称性成为交流虚地。M1 的漏极电流增加 $g_{m1}v_{in}/2$；由于 M6 固定注入节点 A 的电流，M3 的电流及 M4 的镜像电流都减小 $g_{m1}v_{in}/2$（$\Delta i_{d4} = -g_{m1}v_{in}/2$）。同时 M2 的漏极电流减小 $g_{m2}v_{in}/2 = g_{m1}v_{in}/2$（$\Delta i_{d2} = -g_{m1}v_{in}/2$）。两路变化均向外推入输出短路：

$$
i_o = -\Delta i_{d2} - \Delta i_{d4} = \frac{g_{m1}v_{in}}{2} + \frac{g_{m1}v_{in}}{2} = g_{m1}v_{in}, \qquad \overline{v_{eq}^2} = \frac{\overline{i_{to}^2}}{g_{m1}^2}.
$$

在饱和区晶体管的小信号模型中，栅极参考噪声电压 $v_{ni}$ 等效于并联在漏源两端、大小为 $g_{mi}v_{ni}$ 的沟道噪声电流源。

### 第 2 步 — 输入对 M1、M2

令 $v_1 = v_2 = 0$ 且仅保留 $v_{n1}$（将尾电流管 M5 视为理想电流源，$g_{ds5} \ll g_{m1}$），对公共源极节点列 KCL 得 $g_{m1}(v_{n1} - v_s) + g_{m1}(0 - v_s) = 0$，故 $v_s = v_{n1}/2$。等价地，串联在 M1 栅极上的 $v_{n1}$ 与额外的输入 $v_1$ 无法区分：输出电流的一半（$g_{m1}v_{n1}/2$）经 M1 → M3 → M4 到达输出，另一半（$g_{m1}v_{n1}/2$）直接经 M2 到达输出，合成 $i_o = +g_{m1}v_{n1}$。同理，$v_{n2}$ 产生 $i_o = -g_{m2}v_{n2} = -g_{m1}v_{n2}$（一半直接经 M2，一半经 M1 → M3 → M4）。二者对 $\overline{i_{to}^2}$ 的互不相关贡献为

$$
\overline{i_{o,12}^2} = g_{m1}^2\overline{v_{n1}^2} + g_{m2}^2\overline{v_{n2}^2} = g_{m1}^2\left(\overline{v_{n1}^2} + \overline{v_{n2}^2}\right).
$$

### 第 3 步 — 电流镜 M3、M4 与电流源 M6、M7

忽略 $g_{ds} \ll g_m$，此时节点 A 对地小信号阻抗为 $1/g_{m3}$（其余未激励支路等效为理想电流源）：

**M3。** 将 $v_{n3}$ 串联在 M3 栅极上，有 $i_{d3} = g_{m3}(v_a + v_{n3})$。由于 M6 和 M1 注入节点 A 的电流固定，必有 $i_{d3} = 0$，即 $v_a = -v_{n3}$。M4 以节点 A 作为栅极，因此从输出端抽取 $i_{d4} = g_{m4}v_a = -g_{m3}v_{n3}$，向输出短路送出 $i_o = -i_{d4} = +g_{m3}v_{n3}$。

**M4。** 其噪声电压 $v_{n4}$ 直接从输出端抽取漏极电流 $i_{d4} = g_{m4}v_{n4} = g_{m3}v_{n4}$，故 $i_o = -i_{d4} = -g_{m3}v_{n4}$。

**M6。** 其栅极噪声 $v_{n6}$ 向节点 A 注入小信号电流 $i_{sd6} = -g_{m6}v_{n6}$。由于节点 A 处阻抗最低的通路是二极管连接的 M3（$1/g_{m3}$），该电流全部流入 M3（$i_{d3} = -g_{m6}v_{n6}$）并被 M4 镜像（$i_{d4} = -g_{m6}v_{n6}$），于是 $i_o = -i_{d4} = +g_{m6}v_{n6}$。

**M7。** 其栅极噪声 $v_{n7}$ 直接向输出短路注入 $i_{sd7} = -g_{m7}v_{n7} = -g_{m6}v_{n7}$，故 $i_o = -g_{m6}v_{n7}$。

将以上四项互不相关的贡献相加，得

$$
\overline{i_{o,3467}^2} = g_{m3}^2\left(\overline{v_{n3}^2} + \overline{v_{n4}^2}\right) + g_{m6}^2\left(\overline{v_{n6}^2} + \overline{v_{n7}^2}\right).
$$

### 第 4 步 — 尾电流管 M5

由于差分对对共模尾电流对称，M5 中的噪声电流 $i_{n5} = g_{m5}v_{n5}$ 在 M1 与 M2 之间平均分配。流经 M2 的一半使从输出端抽取的电流增加 $i_{n5}/2$（$\Delta i_{d2} = +i_{n5}/2$）。流经 M1 的一半取自节点 A，而该节点上 M6 的电流固定，因此 M3 的电流及 M4 对它的镜像均减小 $i_{n5}/2$（$\Delta i_{d4} = -i_{n5}/2$）。在输出短路处 $\Delta i_o = -(\Delta i_{d2} + \Delta i_{d4}) = 0$，故 M5 在一阶近似下没有贡献。（在保留有限 $g_{ds}$ 的精确节点分析中，节点 A 处 M3–M4 的电流镜增益略降至 $\eta = g_{m3}/(g_{m3} + g_{ds1} + g_{ds3} + g_{ds6}) < 1$，仅留下极小的未抵消输出电流 $(1-\eta)i_{n5}/2$，其功率贡献为 $(g_{ds}/g_m)^2$ 量级。）

### 第 5 步 — 等效输入噪声

将所有互不相关的贡献相加并除以 $g_{m1}^2$：

$$
\overline{v_{eq}^2} = \overline{v_{n1}^2} + \overline{v_{n2}^2} + \left(\frac{g_{m3}}{g_{m1}}\right)^2\left(\overline{v_{n3}^2} + \overline{v_{n4}^2}\right) + \left(\frac{g_{m6}}{g_{m1}}\right)^2\left(\overline{v_{n6}^2} + \overline{v_{n7}^2}\right).
$$

各对器件匹配（$\overline{v_{n1}^2} = \overline{v_{n2}^2}$、$\overline{v_{n3}^2} = \overline{v_{n4}^2}$、$\overline{v_{n6}^2} = \overline{v_{n7}^2}$）时，上式化为

$$
\overline{v_{eq}^2} = 2\overline{v_{n1}^2} + 2\left(\frac{g_{m3}}{g_{m1}}\right)^2\overline{v_{n3}^2} + 2\left(\frac{g_{m6}}{g_{m1}}\right)^2\overline{v_{n6}^2}.
$$

在题给相同尺寸（$W/L = 100\ \mu\mathrm{m}/1\ \mu\mathrm{m}$）和第 1 步所得偏置电流下，M1 和 M3 都是工作在 $50\ \mu\mathrm{A}$ 的 n 沟道管，故 $g_{m3} = g_{m1}$（且 $\overline{v_{n3}^2} = \overline{v_{n1}^2}$）。由 $g_m = \sqrt{2K'(W/L)I_D}$ 得

$$
\left(\frac{g_{m6}}{g_{m1}}\right)^2 = \frac{K'_P I_{D6}}{K'_N I_{D1}} = \frac{K'_P \cdot 100\ \mu\mathrm{A}}{K'_N \cdot 50\ \mu\mathrm{A}} = \frac{2K'_P}{K'_N}.
$$

因此 $\overline{v_{eq}^2} = 2\overline{v_{n1}^2} + 2\overline{v_{n3}^2} + 2(g_{m6}/g_{m1})^2\overline{v_{n6}^2} = 4\overline{v_{n1}^2} + 2(g_{m6}/g_{m1})^2\overline{v_{n6}^2}$。作为示例，若代入 Allen & Holberg 教材标准 CMOS 工艺参数（表 3.1-2，题干未给出：$K'_N = 110\ \mu\mathrm{A/V^2}$、$K'_P = 50\ \mu\mathrm{A/V^2}$），则

$$
\left(\frac{g_{m6}}{g_{m1}}\right)^2 = \frac{(50\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(50\ \mu\mathrm{A})} = \frac{10}{11} \approx 0.91.
$$

可见电流源 M6、M7 的噪声贡献几乎与输入对相当：$\overline{v_{eq}^2} = 2\overline{v_{n1}^2} + 2\overline{v_{n3}^2} + 1.82\,\overline{v_{n6}^2} = 4\overline{v_{n1}^2} + 1.82\,\overline{v_{n6}^2}$。
