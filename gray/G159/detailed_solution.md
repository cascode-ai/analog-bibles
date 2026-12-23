# Detailed solution - G159

Find the dc output with zero differential input. Perfect matching forces the drain of $M_4$ to the same voltage as the diode $M_3$, so the gate of $M_6$ sits at $V_{DD}-|V_{GS3}|$; the aspect-ratio condition then makes $M_6$ a replica of $M_3$, which fixes the output. The offset is the input needed to move this output to the midpoint of the supplies, i.e. the output error divided by the gain. As the requested form implies, $M_5$ and $M_7$ are treated as ideal current sources, while the finite $r_o$ of the p-channel devices sets the output voltage and the gain.

### Step 1 — First-stage output at zero input

With $v_i=0$, the differential pair splits the tail current equally, $I_{D1}=I_{D2}=I_{D5}/2$, and the mirror gives $|I_{D3}|=|I_{D4}|=I_{D5}/2$. $M_3$ and $M_4$ share the same gate-source voltage; with channel-length modulation, $|I_{D4}|=|I_{D3}|$ (and simultaneously $I_{D2}=I_{D1}$ by left-right symmetry even if $M_1$, $M_2$ have finite $r_o$) only when $V_{SD4}=V_{SD3}=|V_{GS3}|$. Since $M_3$ is an enhancement p-channel device ($V_{t3}<0$ and $V_{ov3}=V_{GS3}-V_{t3}<0$), $|V_{GS3}|=-V_{GS3}=|V_{t3}|+|V_{ov3}|=-(V_{t3}+V_{ov3})$. Thus the first-stage output, which is the gate of $M_6$, sits at $V_{DD}-|V_{GS3}|$, and

$$
|V_{GS6}|=|V_{GS3}|=|V_{t3}|+|V_{ov3}|=-(V_{t3}+V_{ov3}).
$$

### Step 2 — Second-stage current and output voltage

$M_5$ and $M_7$ share the gate voltage of $M_8$; treating them as ideal current sources gives $I_{D7}=I_{D5}(W/L)_7/(W/L)_5$. The given condition, $(W/L)_3/(W/L)_6=\tfrac12(W/L)_5/(W/L)_7$, rearranges to

$$
\frac{|I_{D3}|}{(W/L)_3}=\frac{I_{D5}/2}{(W/L)_3}=\frac{I_{D5}(W/L)_7/(W/L)_5}{(W/L)_6}=\frac{I_{D7}}{(W/L)_6}.
$$

$M_3$ and $M_6$ therefore have equal current densities. With equal $|V_{GS}|$ and perfect matching, $M_6$ carries exactly the current $I_{D7}$ supplied by $M_7$ only if the source-drain voltage of $M_6$ also equals that of $M_3$:

$$
V_{SD6}=V_{SD3}=|V_{t3}|+|V_{ov3}|\ \Rightarrow\ V_O=V_{DD}-|V_{t3}|-|V_{ov3}|=V_{DD}+V_{t3}+V_{ov3}.
$$

### Step 3 — Small-signal gain sign and systematic input offset

Verify the polarity of $A_v = v_o/v_i$ for $v_i = v_{G1} - v_{G2}$ in the reversed-polarity op amp:

- **First stage ($M_1$–$M_4$):** raising $v_{G1}$ relative to $v_{G2}$ increases $I_{D1}$ (and hence the mirrored current $|I_{D4}|$ sourced by $M_4$) while decreasing $I_{D2}$, driving the first-stage output $v_{o1}$ upward, so $A_{v1} = v_{o1}/v_i = +g_{m1}(r_{o2}\parallel r_{o4}) > 0$.
- **Second stage ($M_6$–$M_7$):** $M_6$ is a p-channel common-source stage, so raising its gate $v_{o1}$ reduces $|V_{GS6}|$ and pulls $v_o$ downward, giving $A_{v2} = v_o/v_{o1} = -g_{m6}(r_{o6}\parallel r_{o7}) < 0$.

Hence the overall op-amp gain remains negative, $A_v = A_{v1}A_{v2} = -g_{m1}(r_{o2}\parallel r_{o4})g_{m6}(r_{o6}\parallel r_{o7}) < 0$ (reducing to $r_{o6}\parallel r_{o7} = r_{o6}$ when $M_7$ is treated as ideal, $r_{o7}\to\infty$).

The midpoint between $V_{DD}$ and $-V_{SS}$ is $(V_{DD}-V_{SS})/2$. Moving the output from $V_O$ to this midpoint requires a differential input $\Delta V_o/A_v$:

$$
V_{OS(sys)}=\frac{\dfrac{V_{DD}-V_{SS}}{2}-\left(V_{DD}-|V_{t3}|-|V_{ov3}|\right)}{A_v}=\frac{\dfrac{V_{DD}+V_{SS}}{2}-|V_{t3}|-|V_{ov3}|}{|A_v|}=\frac{\dfrac{V_{DD}+V_{SS}}{2}+V_{t3}+V_{ov3}}{|A_v|}.
$$

It vanishes only if $|V_{GS3}|=(V_{DD}+V_{SS})/2$. In the usual case $|V_{GS3}|<(V_{DD}+V_{SS})/2$ the output sits above the midpoint, and because $A_v<0$ a positive $v_{G1}-v_{G2}$ is needed to pull it down. The offset is small, the output error divided by a gain of order $(g_mr_o)^2$.

### Step 4 — Model premise

The result rests on the approximation stated at the start. If channel-length modulation is neglected in every device ($\lambda = 0$), the currents balance at $v_i=0$ for any output that keeps $M_6$ and $M_7$ saturated: the output is undetermined, the gain infinite and the offset zero. If $\lambda$ is kept in $M_5$ and $M_7$ as well, the balance $|I_{D6}|=I_{D7}$ requires $(1+|\lambda_p|V_{SD6})/(1+|\lambda_p|V_{SD3})=(1+\lambda_nV_{DS7})/(1+\lambda_nV_{DS5})$, which to first order gives $V_O \approx (|\lambda_p|x + \lambda_n V_S)/(|\lambda_p|+\lambda_n)$ with $x = V_{DD}-|V_{GS3}|$ and $V_S$ the tail-node voltage. Because $V_O$ then moves substantially with the input common-mode level (through $V_S$) and depends on $\lambda_n/|\lambda_p|$, the offset can no longer be written in the requested variables alone.
