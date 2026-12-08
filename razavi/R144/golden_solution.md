# Golden Solution - R144

## Reference answer

Equation (3.149) prints the denominator $2+(1+r_O/R_D)$. The matched circuit gives $2(1+r_O/R_D)$. These denominators coincide only at $r_O=R_D$.

Let $i$ enter the source at $X$. The gate and bulk draw no low-frequency signal current, so $v_{out}=iR_D$. The drain-to-source current is $-i=-(g_m+g_{mb})v_X+(iR_D-v_X)/r_O$. Solving for $v_X/i$ and using $v_{in}=iR_S+v_X$ gives

$$R_{in}=\frac{R_D+r_O}{1+(g_m+g_{mb})r_O},\qquad \frac{v_{out}}{v_{in}}=\frac{R_D}{R_S+R_{in}}.$$

With $R_{in}=R_S$,

$$\frac{v_{out}}{v_{in}}=\frac{R_D}{2R_S}
=\frac{1+(g_m+g_{mb})r_O}{2(1+r_O/R_D)}.$$

## Grading notes

- +2 for a valid proof of Eq. (3.150) and the corrected Eq. (3.149). A correct derivation that explicitly explains the printing conflict earns full credit.
- +1 for both results with a minor gap.
- 0 for proving only one result.
- −2 for asserting the printed sum is generally exact, using $1/(g_m+g_{mb})$ as the exact input resistance, or claiming an inverting gain.
