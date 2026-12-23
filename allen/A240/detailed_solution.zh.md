# 详细步骤 - A240

M1 的漏极电流流过二极管连接的 PMOS 管 M2，再经 M3 镜像注入输出节点。由于 M1 源极和 M3 漏极向输出端注入同相的小信号电流，该电流镜构成局部负反馈，使源极跟随器的等效跨导乘以 $1 + g_{m3}/g_{m2} = 1 + B$。我们先以小信号跨导参数和 $R_L$ 推导电压增益与输出电阻表达式，再求解直流工作点并检验各管饱和条件，最后代入数值计算。

### 第 1 步 — 小信号方程

忽略沟道长度调制（$r_{ds} \to \infty$）与体效应（$g_{mb} = 0$），将 $+3\ \mathrm{V}$ 电源视为交流地，理想 1-mA 电流沉视为交流开路。

1. **M1 小信号电流：** 从漏极流向源极的电流为
   $$
   i_{d1} = g_{m1}v_{gs1} = g_{m1}(v_{in} - v_{out}),
   $$
   该电流从 M1 的源极流入输出节点。

2. **M2–M3 电流镜：** M2 为二极管连接且源极接交流地，故 $v_{sg2} = -v_{d2} = -v_{d1}$。在 M1/M2 漏极节点列 KCL：
   $$
   i_{d2} = g_{m2}v_{sg2} = i_{d1} \quad\Rightarrow\quad v_{sg2} = \frac{i_{d1}}{g_{m2}} = \frac{g_{m1}}{g_{m2}}(v_{in} - v_{out}).
   $$
   M3 与 M2 共栅共源（$v_{sg3} = v_{sg2}$），因此 M3 流入输出节点的小信号漏极电流为
   $$
   i_{d3} = g_{m3}v_{sg3} = \frac{g_{m3}}{g_{m2}}\,i_{d1} = \frac{g_{m3}}{g_{m2}}\,g_{m1}(v_{in} - v_{out}).
   $$

3. **饱和区镜像比：** 忽略沟道长度调制（$\lambda = 0$）且 $V_{SG3} = V_{SG2}$，直流与小信号镜像比相等：
   $$
   B = \frac{I_{D3}}{I_{D2}} = \frac{(W/L)_3}{(W/L)_2} = \frac{100/1}{1/1} = 100, \qquad
   \frac{g_{m3}}{g_{m2}} = \sqrt{\frac{2K'_P(W/L)_3 I_{D3}}{2K'_P(W/L)_2 I_{D2}}} = \frac{(W/L)_3}{(W/L)_2} = B = 100.
   $$

4. **输出节点 KCL：** M1 源极与 M3 漏极流入输出节点的电流之和流经 $R_L$：
   $$
   i_{d1} + i_{d3} = g_{m1}\!\left(1 + \frac{g_{m3}}{g_{m2}}\right)(v_{in} - v_{out}) = (1+B)\,g_{m1}(v_{in} - v_{out}) = \frac{v_{out}}{R_L}.
   $$

### 第 2 步 — 增益与输出电阻表达式

由输出节点 KCL 解得电压增益：
$$
\frac{v_{out}}{v_{in}}
= \frac{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L}{1 + g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L}
= \frac{g_{m1}(g_{m2}+g_{m3})R_L}{g_{m2} + g_{m1}(g_{m2}+g_{m3})R_L}
= \frac{(1+B)g_{m1}R_L}{1 + (1+B)g_{m1}R_L}
= \frac{101\,g_{m1}R_L}{1 + 101\,g_{m1}R_L}.
$$

求如图 1 箭头所示从输出端向电路内看进去的输出电阻 $R_{out}$（不含 $R_L$）：令 $v_{in} = 0$，断开 $R_L$，在输出节点施加测试电压 $v_x$。此时 $v_{gs1} = -v_x$，得 $i_{d1} = -g_{m1}v_x$ 且 $i_{d3} = -(g_{m3}/g_{m2})g_{m1}v_x$。随着 $v_x$ 升高，两条上拉支路的电流均减小，因此测试源必须向电路注入正向电流 $i_x$：
$$
i_x = -i_{d1} - i_{d3} = g_{m1}\!\left(1 + \frac{g_{m3}}{g_{m2}}\right)v_x = (1+B)\,g_{m1}v_x.
$$
由此得
$$
R_{out} = \frac{v_x}{i_x}
= \frac{1}{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)}
= \frac{g_{m2}}{g_{m1}(g_{m2}+g_{m3})}
= \frac{1}{(1+B)g_{m1}}
= \frac{1}{101\,g_{m1}}.
$$

### 第 3 步 — 直流偏置电流与饱和区检验

直流输出电压 $V_{out,\mathrm{dc}} = 0\ \mathrm{V}$，故负载电阻 $R_L$ 中无直流电流。1-mA 电流沉承载 M1 电流与 M3 镜像电流之和（$I_{D3} = B I_{D2} = B I_{D1}$）：
$$
I_{D1} + B I_{D1} = 1\ \mathrm{mA}
\quad\Rightarrow\quad
I_{D1} = I_{D2} = \frac{1\ \mathrm{mA}}{101} = 9.901\ \mu\mathrm{A}, \qquad
I_{D3} = \frac{100}{101}\ \mathrm{mA} = 0.9901\ \mathrm{mA}.
$$

按 MOSFET 平方律饱和模型 $I_D = \frac{1}{2}K'(W/L)V_{OV}^2$（即 $V_{OV} = \sqrt{2I_D/[K'(W/L)]}$）检验各管工作区：

- **M1：**
  $$
  V_{OV1} = V_{GS1} - V_{TN} = \sqrt{\frac{2(9.901\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(100)}} = 0.0424\ \mathrm{V}
  \quad (V_{in,\mathrm{dc}} = V_{GS1} = 0.742\ \mathrm{V}).
  $$
- **M2（二极管连接）：** 导通即饱和，过驱动电压为
  $$
  V_{OV2} = V_{SG2} - |V_{TP}| = \sqrt{\frac{2(9.901\ \mu\mathrm{A})}{(50\ \mu\mathrm{A/V^2})(1)}} = 0.629\ \mathrm{V},
  $$
  故 $V_{SG2} = 0.7 + 0.629 = 1.329\ \mathrm{V}$，$V_{D1} = V_{D2} = 3 - 1.329 = 1.671\ \mathrm{V}$。因为 $V_{DS1} = V_{D1} - V_{out,\mathrm{dc}} = 1.671\ \mathrm{V} > V_{OV1} = 0.0424\ \mathrm{V}$，M1 处于饱和区。
- **M3：** $V_{OV3} = V_{OV2} = 0.629\ \mathrm{V}$，且 $V_{SD3} = 3 - 0 = 3.0\ \mathrm{V} > V_{OV3}$，M3 同样处于饱和区。

### 第 4 步 — 数值计算

由 $g_m = \sqrt{2K'(W/L)I_D}$，保留未舍入的中间值计算：
$$
g_{m1} = \sqrt{2K'_N\left(\frac{W}{L}\right)_1 I_{D1}}
= \sqrt{2(110\ \mu\mathrm{A/V^2})(100)(9.901\ \mu\mathrm{A})}
= 466.7\ \mu\mathrm{S}.
$$
代入 $1 + B = 101$ 与 $R_L = 50\ \Omega$：
$$
(1+B)g_{m1} = 101(466.7\ \mu\mathrm{S}) = 47.14\ \mathrm{mS}, \qquad
(1+B)g_{m1}R_L = (47.14\ \mathrm{mS})(50\ \Omega) = 2.357.
$$
因此，
$$
\frac{v_{out}}{v_{in}} = \frac{2.357}{1 + 2.357} = \frac{2.357}{3.357} = 0.702\ \mathrm{V/V} \approx 0.70\ \mathrm{V/V}, \qquad
R_{out} = \frac{1}{47.14\ \mathrm{mS}} = 21.2\ \Omega \approx 21\ \Omega.
$$

若将 50-$\Omega$ 负载并联计入，输出节点的总小信号电阻为 $R_{out}\parallel R_L = (21.21\ \Omega)(50\ \Omega)/(21.21\ \Omega + 50\ \Omega) = 14.9\ \Omega \approx 15\ \Omega$。若没有电流镜，M1 自身的 $1/g_{m1}$ 高达 $2.14\ \mathrm{k\Omega}$；局部电流反馈使输出电阻降低为原来的 101 分之一，从而使该源极跟随器能够以约 0.70 的增益驱动 50-$\Omega$ 负载。
