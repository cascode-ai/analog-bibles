$a_{cmc} = +65.7$（精确小信号解，$\approx +66$），或在一阶理想电流镜近似下为 $+66.7$（$+g_{m5h}(r_{o8}\parallel r_{o9}) = +g_{m5h}(r_{o6}\parallel r_{o7})$）。

- **共模半边电路参数**（假设所有晶体管工作在饱和区，半边电路各支路电流为 $100\ \mu\mathrm{A}$，$|V_{ov}| = 0.2\ \mathrm{V}$）：半个 $M_5$ 的 $g_{m5h} = g_{m5}/2 = [2(200\ \mu\mathrm{A})/(0.2\ \mathrm{V})]/2 = 1\ \mathrm{mA/V}$，$r_{o5h} = 2r_{o5} = 2(10\ \mathrm{V}/200\ \mu\mathrm{A}) = 100\ \mathrm{k\Omega}$。其余各管均有 $g_m = 1\ \mathrm{mA/V}$，且 $r_{o1} = r_{o2} = r_{o7} = r_{o9} = 100\ \mathrm{k\Omega}$，$r_{o3} = r_{o4} = r_{o6} = r_{o8} = 200\ \mathrm{k\Omega}$。
- **信号电流通路与输出电阻**：当 $v_{ic} = 0$ 时，$M_1$ 工作在共栅状态，从其源极看进去的输入电阻为 $R_{\mathrm{in}1} \approx 1/g_{m1} = 1\ \mathrm{k\Omega}$（精确值 $1.000\ \mathrm{k\Omega}$）。因此尾电流增量 $g_{m5h}v_{cmc}$ 中有 $r_{o5h}/(r_{o5h} + R_{\mathrm{in}1}) \approx 100/101 = 0.990$ 的比例经 $M_1$ 从二极管连接的 $M_3$ 抽取，再由 $M_8$ 以电流传输比 $g_{m8}/(g_{m3} + 1/r_{o3}) = 0.995$（理想为 $1$）镜像注入输出节点 $V_{o2}$（另一侧经 $M_2$、$M_4$、$M_6$ 注入 $V_{o1}$ 完全对称）。每个输出节点的电阻均为 $R = r_{o8}\parallel r_{o9} = r_{o6}\parallel r_{o7} = 200\ \mathrm{k\Omega}\parallel 100\ \mathrm{k\Omega} = 66.7\ \mathrm{k\Omega}$。
- **符号与数值**：升高 $v_{cmc}$ 会增大尾电流，从而增大镜像后注入 $V_{o1}$、$V_{o2}$ 的 PMOS 电流，使 $v_{oc}$ 升高（$a_{cmc} > 0$）。一阶近似：$a_{cmc} \approx +g_{m5h}R = +(1\ \mathrm{mA/V})(66.7\ \mathrm{k\Omega}) = +66.7$；精确小信号解：$a_{cmc} = +(1\ \mathrm{mA/V})(0.990)(0.995)(66.7\ \mathrm{k\Omega}) = +65.7$（$\approx +66$）。

## 评分说明

+2：$+65.7$ 至 $+66.7$（即 $\approx +66 \pm 5\%$，同时覆盖精确小信号解 $+65.7$ 与理想电流镜近似 $+66.7$），给出正号，并说明经 $M_1$（或 $M_2$）与 PMOS 电流镜的信号通路。+1：幅值正确，但符号错误或未说明。0：方法正确但差一个因子 2（误用完整的 $g_{m5}$ 而非 $g_{m5h}$，得到 $\approx +133$）。−2（作为事实断言）：将输出电阻误取为单级差分对的源极负反馈/共源共栅类电阻（例如 $r_{o3}\parallel [r_{o1}(1 + g_{m1}r_{o5h})] \approx 196\ \mathrm{k\Omega}$ 导致增益约 $200$，或仅取 $r_{o1}(1 + g_{m1}r_{o5h})$ 导致增益达 $10^4$ 量级），或声称增益约为 $-1$ 或接近零。
