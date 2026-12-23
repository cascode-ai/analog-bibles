# Golden Solution - A144

## Reference answer

Neglecting output conductances ($g_{ds} \ll g_{m3}$):
$$
\frac{v_{o2}}{v_{id}} \approx +\frac{g_{m2}}{2g_{m4}} = +\frac{1}{2}\sqrt{\frac{K'_N(W/L)_1}{K'_P(W/L)_3}} = +0.742\sqrt{\frac{(W/L)_1}{(W/L)_3}},
$$
and $v_{o1}/v_{id} = -v_{o2}/v_{id}$. For equal $W/L$ of all four transistors, $v_{o2}/v_{id} \approx +0.74\ \mathrm{V/V}$ and $v_{o1}/v_{id} \approx -0.74\ \mathrm{V/V}$.

- Each input transistor receives $\pm v_{id}/2$ (the common-source node is an ac ground for pure differential signals). Its signal drain current $\pm g_m v_{id}/2$ drives the output node conductance $g_{m3} + g_{ds1} + g_{ds3}$ (resistance $(1/g_{m3}) \parallel r_{ds3} \parallel r_{ds1}$), giving $v_{o1}/v_{id} = -g_{m1}/[2(g_{m3}+g_{ds1}+g_{ds3})] \approx -g_{m1}/(2g_{m3})$ and $v_{o2}/v_{id} = +g_{m2}/[2(g_{m4}+g_{ds2}+g_{ds4})] \approx +g_{m2}/(2g_{m4})$.
- Using $g_m \approx \sqrt{2K'(W/L)I_D}$ with matched pairs ($(W/L)_2=(W/L)_1$, $(W/L)_4=(W/L)_3$) and equal bias current $I_D = I_{SS}/2 = 25\ \mu\mathrm{A}$, the current cancels: $\frac{1}{2}\sqrt{110/50} = 0.742$, independent of $I_{SS}$ to first order.
- Including $g_{ds} \approx \lambda I_D$ introduces a weak dependence on the common $W/L$ (since $W$ is unspecified): with $g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)(25\ \mu\mathrm{A}) = 2.25\ \mu\mathrm{S}$ and $g_{m4} = 50.0\sqrt{W/L}\ \mu\mathrm{S}$, the equal-$W/L$ gain is $0.742/(1 + 0.045/\sqrt{W/L})$. For the representative case $W/L = 1$ ($W = L = 1\ \mu\mathrm{m}$, $g_{m2} = 74.16\ \mu\mathrm{S}$, $g_{m4} = 50.0\ \mu\mathrm{S}$), $v_{o2}/v_{id} = 74.16/[2(50.0+2.25)] = 0.710\ \mathrm{V/V} \approx 0.71\ \mathrm{V/V}$ ($v_{o1}/v_{id} \approx -0.71\ \mathrm{V/V}$), approaching $0.742\ \mathrm{V/V}$ for larger equal $W/L$.

## Grading notes

+2: magnitude ≈ 0.74 V/V for equal $W/L$ (0.70–0.75 V/V accepted when $g_{ds}$ is included for a stated equal $W/L$) with the general expression $\tfrac{1}{2}\sqrt{K'_N(W/L)_1/(K'_P(W/L)_3)}$ (or the exact form including $g_{ds}$); either output ($v_{o2}/v_{id}$ positive or $v_{o1}/v_{id}$ negative), with consistent sign. +1: right expression with a numerical or sign slip, or the right numerical value without the general expression. 0: the factor $1/2$ missing (1.48 V/V, i.e., differential output gain), with the rest right. −2 (asserted as fact): load resistance taken as $r_{ds}$ (gain in the tens), the inverse ratio $\sqrt{K'_P/K'_N}$, or a gain claimed to depend strongly on $I_{SS}$.
