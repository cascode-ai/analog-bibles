$SR^- = -4\ \mathrm{V/\mu s}$。

- 当大的负向输入阶跃到来（最低至 $v_{IN} = -2.5\ \mathrm{V}$）而 $C_L$ 仍使输出保持在 $v_{OUT} = 0\ \mathrm{V}$ 时，增强型 NMOS 管 M1 满足 $V_{GS1} = v_{IN} - v_{OUT} = -2.5\ \mathrm{V} < 0 < V_T$（且 $V_{DS1} = +2.5\ \mathrm{V} > 0$），因此 M1 截止（$i_{D1} = 0$），不能吸收负载电流。
- 在 $v_{OUT} = 0\ \mathrm{V}$ 时，$10\ \mathrm{k\Omega}$ 负载电阻中的电流为 $v_{OUT}/R_L = 0$，故仅由理想 $200\ \mu\mathrm{A}$ 电流沉对 $50\ \mathrm{pF}$ 电容放电：

$$
SR^- = \left.\frac{dv_{OUT}}{dt}\right|_{v_{OUT}=0} = -\frac{I_Q}{C_L} = -\frac{200\ \mu\mathrm{A}}{50\ \mathrm{pF}} = -4\times10^{6}\ \mathrm{V/s} = -4\ \mathrm{V/\mu s}.
$$

## 评分说明

+2：给出 $-4\ \mathrm{V/\mu s}$（或明确说明为下降/负向压摆率幅值的 $4\ \mathrm{V/\mu s}$），并指出在 $v_{OUT} = 0\ \mathrm{V}$ 时 M1 截止、仅由 $200\ \mu\mathrm{A}$ 电流沉对 $50\ \mathrm{pF}$ 电容放电。+1：方法正确，但出现单位换算疏漏（例如保留 $-4\times 10^6\ \mathrm{V/s}$ 未换算为 $\mathrm{V/\mu s}$，或孤立的数量级词头失误），或显式写错方向符号（写作 $+4\ \mathrm{V/\mu s}$ 并当作上升速率）。0：正确判断 M1 截止并写出 $SR^- = -I_Q/C_L$（$v_{OUT} = 0\ \mathrm{V}$ 时电阻电流为零），但未完成数值计算或出现非概念性的算术失误。−2（作为事实断言）：给出数百 $\mathrm{V/\mu s}$ 的数值（误认为负阶跃时 M1 可吸收电流），或在 $v_{OUT} = 0\ \mathrm{V}$ 时误计入非零电阻电流（例如按电源电压算得 $2.5\ \mathrm{V}/10\ \mathrm{k\Omega} = 250\ \mu\mathrm{A}$ 并与 $200\ \mu\mathrm{A}$ 电流沉合并）。
