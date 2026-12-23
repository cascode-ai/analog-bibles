忽略输出电导（$g_{ds} \ll g_{m3}$）时：
$$
\frac{v_{o2}}{v_{id}} \approx +\frac{g_{m2}}{2g_{m4}} = +\frac{1}{2}\sqrt{\frac{K'_N(W/L)_1}{K'_P(W/L)_3}} = +0.742\sqrt{\frac{(W/L)_1}{(W/L)_3}},
$$
且 $v_{o1}/v_{id} = -v_{o2}/v_{id}$。四个晶体管 $W/L$ 均相等时，$v_{o2}/v_{id} \approx +0.74\ \mathrm{V/V}$，$v_{o1}/v_{id} \approx -0.74\ \mathrm{V/V}$。

- 每个输入管栅极得到 $\pm v_{id}/2$（对纯差模信号，公共源极节点为交流地）。其信号漏极电流 $\pm g_m v_{id}/2$ 流入输出节点电导 $g_{m3} + g_{ds1} + g_{ds3}$（等效电阻 $(1/g_{m3}) \parallel r_{ds3} \parallel r_{ds1}$），因此 $v_{o1}/v_{id} = -g_{m1}/[2(g_{m3}+g_{ds1}+g_{ds3})] \approx -g_{m1}/(2g_{m3})$，$v_{o2}/v_{id} = +g_{m2}/[2(g_{m4}+g_{ds2}+g_{ds4})] \approx +g_{m2}/(2g_{m4})$。
- 由 $g_m \approx \sqrt{2K'(W/L)I_D}$，结合对称匹配（$(W/L)_2=(W/L)_1$、$(W/L)_4=(W/L)_3$）及相等的偏置电流 $I_D = I_{SS}/2 = 25\ \mu\mathrm{A}$，电流相消：$\frac{1}{2}\sqrt{110/50} = 0.742$，一阶上与 $I_{SS}$ 无关。
- 计入 $g_{ds} \approx \lambda I_D$ 后，增益对共同的 $W/L$ 取值存在微弱依赖（题中未给出 $W$）：由 $g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)(25\ \mu\mathrm{A}) = 2.25\ \mu\mathrm{S}$ 与 $g_{m4} = 50.0\sqrt{W/L}\ \mu\mathrm{S}$，等 $W/L$ 时的增益为 $0.742/(1 + 0.045/\sqrt{W/L})$。取典型情形 $W/L = 1$（即 $W = L = 1\ \mu\mathrm{m}$，$g_{m2} = 74.16\ \mu\mathrm{S}$，$g_{m4} = 50.0\ \mu\mathrm{S}$），得 $v_{o2}/v_{id} = 74.16/[2(50.0+2.25)] = 0.710\ \mathrm{V/V} \approx 0.71\ \mathrm{V/V}$（$v_{o1}/v_{id} \approx -0.71\ \mathrm{V/V}$）；随共同的 $W/L$ 增大，增益趋近于 $0.742\ \mathrm{V/V}$。

## 评分说明

+2：等 $W/L$ 时幅值约为 0.74 V/V（计入 $g_{ds}$ 且说明所取等 $W/L$ 值时，接受 0.70–0.75 V/V），并给出通式 $\tfrac{1}{2}\sqrt{K'_N(W/L)_1/(K'_P(W/L)_3)}$（或保留 $g_{ds}$ 的完整表达式）；任选一端输出（$v_{o2}/v_{id}$ 为正或 $v_{o1}/v_{id}$ 为负），符号须与所选输出一致。+1：通式正确但存在数值或符号笔误，或数值正确但未给出通式。0：漏掉因子 $1/2$（得 1.48 V/V，即双端差分输出增益），其余正确。−2（作为事实断言）：将负载电阻误取为 $r_{ds}$（得出数十量级的增益）、错用倒数比 $\sqrt{K'_P/K'_N}$，或声称增益强烈依赖 $I_{SS}$。
