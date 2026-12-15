# Golden Solution - R306

## Reference answer

### Very low frequency

With both capacitors open, $M_2$ is common-gate and $M_3$ is diode-connected through $R_2$. Let $g_{Ok}=1/r_{Ok}$ and $B=g_{m2}+g_{O2}$. The output shunt conductance is $G_L=g_{m3}+g_{O3}$. If $i_2$ flows from the output to the source of $M_2$ (node X), KCL gives

$$i_2=g_{m1}V_{in}+g_{O1}V_X=-G_L V_{out}=g_{O2}V_{out}-BV_X.$$

Hence

$$A_{v,low}=-\frac{g_{m1}}{G_L+g_{O1}(G_L+g_{O2})/B}.$$

This reduces to $-g_{m1}/g_{m3}$ when $g_{m3}r_{O3}\gg1$ and the cascode transconductance and loading corrections are negligible.

### Very high frequency

With both capacitors shorted, $M_2$ is diode-connected, $M_3$ has its gate at AC ground and $G_H=1/R_1+1/R_2+g_{O3}$ loads the output. Now $i_2=B(V_{out}-V_X)=-G_H V_{out}$. The same balance at X gives

$$A_{v,high}=-\frac{g_{m1}}{g_{O1}+G_H(1+g_{O1}/B)}
\approx -g_{m1}(r_{O1}\parallel R_1\parallel R_2\parallel r_{O3}) \quad (Br_{O1}\gg1).$$

## Grading notes

- +2 for both limits with the correct capacitor connections. At low frequency accept $-g_{m1}/g_{m3}$, the exact form or $-g_{m1}(R_{casc}\parallel 1/g_{m3}\parallel r_{O3})$, where $R_{casc}=r_{O1}+r_{O2}+g_{m2}r_{O1}r_{O2}$. At high frequency accept the exact form or the indicated approximation.
- +1 if both approximate results are otherwise correct but one resistor is missing from the high-frequency parallel combination.
- 0 if one limit is correct.
- −2 for treating $M_3$ as a current source at low frequency or $M_2$ as a cascode at high frequency, or claiming that $R_1$ or $R_2$ carries signal current at DC.
