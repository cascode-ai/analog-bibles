# 详细步骤 - A234

该级上下两半都是流过同一直流漏极电流 $I_D$ 的共源共栅结构，因此输出电阻是两个形如 $(g_m+g_{mbs})r_{ds}^2$ 的共源共栅电阻的并联。下面由图 1(b) 的小信号模型依次推导输出电阻 $R_{out}$、电压增益 $A_v = -G_m R_{out} \approx -g_{m1}R_{out}$ 和输出主极点 $|p_1| \approx 1/(R_{out}C_{out})$，再代入宽长比 $W/L$ 固定且 $\lambda V_{DS} \ll 1$ 时的强反型饱和区关系 $g_m \approx \sqrt{2K'(W/L)I_D} \propto I_D^{1/2}$ 与 $g_{ds} = 1/r_{ds} \approx \lambda I_D \propto I_D$。

### 第 1 步 — 输出电阻

令 $v_{in} = 0$，在图 1(b) 中向 M2 漏极（`D2`）注入测试电流 $i_x$（节点电压为 $v_x$），求向下看入下支路共源共栅结构的电阻。由于电流 $i_x$ 全部经节点 `D1 = S2` 并仅通过 $r_{ds1}$ 流向地，有 $v_1 = i_x r_{ds1}$。对 `D2` 列基尔霍夫电流定律（KCL）得

$$
i_x = \frac{v_x - v_1}{r_{ds2}} - (g_{m2}+g_{mbs2})v_1 \implies v_x = \big[r_{ds1}+r_{ds2}+(g_{m2}+g_{mbs2})r_{ds1}r_{ds2}\big]i_x,
$$

故

$$
R_{down} = r_{ds1}+r_{ds2}+(g_{m2}+g_{mbs2})r_{ds1}r_{ds2}.
$$

上支路 p 沟道共源共栅结构具有完全相同的小信号拓扑（将 M1、M2、$v_1$ 对应换为 M4、M3、$v_4$），向上看入 M3 漏极（`D3`）的电阻为

$$
R_{up} = r_{ds3}+r_{ds4}+(g_{m3}+g_{mbs3})r_{ds3}r_{ds4}.
$$

在强反型饱和区，当 $(g_{m2}+g_{mbs2})r_{ds1},\,(g_{m2}+g_{mbs2})r_{ds2} \gg 1$ 且 $(g_{m3}+g_{mbs3})r_{ds3},\,(g_{m3}+g_{mbs3})r_{ds4} \gg 1$ 时，$g_mr_{ds}^2$ 乘积项占主导。记 $g_{mbsi} = \eta_i g_{mi}$，其中 $\eta_i = \gamma_i/(2\sqrt{2|\phi_F|+|V_{SBi}|})$（$i = 2, 3$），则

$$
R_{down} \approx (g_{m2}+g_{mbs2})r_{ds1}r_{ds2} = (1+\eta_2)g_{m2}r_{ds1}r_{ds2},
$$

$$
R_{up} \approx (g_{m3}+g_{mbs3})r_{ds3}r_{ds4} = (1+\eta_3)g_{m3}r_{ds3}r_{ds4},
$$

$$
R_{out} = R_{down}\parallel R_{up} \approx \big[(1+\eta_2)g_{m2}r_{ds1}r_{ds2}\big]\parallel\big[(1+\eta_3)g_{m3}r_{ds3}r_{ds4}\big].
$$

由于 $|V_{SB2}|$ 和 $|V_{SB3}|$ 仅在 $\sqrt{2|\phi_F|+|V_{SB}|}$ 中影响 $\eta_2$ 与 $\eta_3$，因子 $1+\eta_2$ 和 $1+\eta_3$ 随 $I_D$ 变化极弱，可视为近似常数的前置系数，不改变 $I_D$ 的幂次标度关系。若忽略体效应，只需令 $\eta_2 = \eta_3 = 0$。

### 第 2 步 — 输出电阻随电流的变化

四只晶体管串联在同一支路中，流过相同的直流漏极电流 $I_D$。在强反型饱和区（$\lambda V_{DS} \ll 1$）下，$g_{mi} \approx \sqrt{2K'_i(W/L)_i I_D}$（其中 NMOS 管 M1–M2 有 $K'_1 = K'_2 = K'_N$，PMOS 管 M3 有 $K'_3 = K'_P$），$r_{dsi} = 1/g_{dsi} \approx 1/(\lambda_i I_D)$。于是

$$
R_{down} \approx (1+\eta_2)\frac{\sqrt{2K'_2(W/L)_2 I_D}}{\lambda_1\lambda_2 I_D^2} = \frac{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}{\lambda_1\lambda_2}\,I_D^{-3/2},
$$

上支路 $R_{up}$ 同理。将两条支路的电导 $1/R_{down} + 1/R_{up}$ 相加，得

$$
R_{out} \approx \frac{I_D^{-3/2}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}}\ \propto\ I_D^{-3/2}.
$$

若忽略体效应（$\eta_2 = \eta_3 = 0$），则化简为 $R_{out} \approx I_D^{-3/2}\Big/\!\left[\dfrac{\lambda_1\lambda_2}{\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{\sqrt{2K'_3(W/L)_3}}\right] \propto I_D^{-3/2}$。

### 第 3 步 — 小信号电压增益

为求短路跨导 $G_m$，在图 1(b) 中将输出节点（`D2 = D3`）交流接地（$v_{out} = 0$）。对节点 `D1 = S2` 列 KCL 得

$$
g_{m1}v_{in} + (g_{m2}+g_{mbs2}+g_{ds1}+g_{ds2})v_1 = 0 \implies v_1 = -\frac{g_{m1}v_{in}}{g_{m2}+g_{mbs2}+g_{ds1}+g_{ds2}}.
$$

因此，从 `D2` 向下抽走的短路输出电流为

$$
i_{sc} = -(g_{m2}+g_{mbs2}+g_{ds2})v_1 = g_{m1}\frac{g_{m2}+g_{mbs2}+g_{ds2}}{g_{m2}+g_{mbs2}+g_{ds1}+g_{ds2}}\,v_{in} = G_m v_{in}.
$$

由于 $(g_{m2}+g_{mbs2})r_{ds1} \gg 1$，M1 的小信号电流 $g_{m1}v_{in}$ 几乎全部经 M2 送往输出端而不会经 $r_{ds1}$ 分流，故 $G_m \approx g_{m1}$。于是

$$
A_v = -G_m R_{out} \approx -g_{m1}R_{out} \approx -\frac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}}\ \propto\ I_D^{1/2}\cdot I_D^{-3/2} = I_D^{-1}.
$$

若忽略体效应（$\eta_2 = \eta_3 = 0$），则

$$
A_v \approx -\frac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{\sqrt{2K'_3(W/L)_3}}}\ \propto\ I_D^{-1}.
$$

### 第 4 步 — 主极点与一致性校核

输出节点兼有极高的电阻 $R_{out} \sim (1+\eta)g_mr_{ds}^2$ 和固定负载电容 $C_{out}$。相比之下，内部共源共栅节点（如 `D1 = S2`）在低频下的开路电阻仅为 $r_{ds}$ 量级（$R_{10} = r_{ds1}\parallel\dfrac{r_{ds2}+R_{up}}{1+(g_{m2}+g_{mbs2})r_{ds2}} \lesssim r_{ds1}$，比 $R_{out}$ 小约 $g_mr_{ds} \gg 1$ 倍）；而在高于 $|p_1|$ 的频率下，$C_{out}$ 将输出节点交流短路到地，使内部节点 `D1 = S2` 和 `D4 = S3` 看到的电阻仅约 $1/(g_{m2}+g_{mbs2})$ 与 $1/(g_{m3}+g_{mbs3})$，其非主极点位于 $(g_{m2}+g_{mbs2})/C_1$ 和 $(g_{m3}+g_{mbs3})/C_4$ 附近（均按 $I_D^{1/2}$ 变化，远高于 $|p_1|$）。因此主极点由输出节点决定：

$$
|p_1| \approx \frac{1}{R_{out}C_{out}} \approx \frac{I_D^{3/2}}{C_{out}}\left[\frac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\frac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}\right]\ \propto\ I_D^{3/2}.
$$

一致性校核：增益带宽积 $\mathrm{GBW} = |A_v|\cdot|p_1| \approx g_{m1}/C_{out} \propto I_D^{1/2}$，与 $I_D^{-1}\cdot I_D^{3/2} = I_D^{1/2}$ 完全吻合。

小结：$R_{out}\propto I_D^{-3/2}$，$|A_v|\propto I_D^{-1}$，$|p_1|\propto I_D^{3/2}$。与采用普通电流源负载的简单共源共栅放大器（$R_{out} \propto I_D^{-1}$、$|A_v| \propto I_D^{-1/2}$、$|p_1| \propto I_D$）相比，本电路三项标度指数的绝对值均增强了半次幂，因为上下两条支路都没有单个 $r_{ds}$ 来限制输出电阻。
