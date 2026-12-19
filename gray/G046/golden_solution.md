# Golden Solution - G046

## Reference answer

The equivalent transistor has width $W_1+W_2$ and length $L$. In Fig. 1 the gates, drains and sources are connected to their respective common nodes. With a common body bias, the devices share $V_{GS}$, $V_{DS}$ and $V_{SB}$, and have the same threshold $V_t$ and process transconductance parameter $k'$.

Use the long-channel square-law model with $\lambda=0$ and NMOS voltages ($V_{DS}\ge 0$). For PMOS use source-to-gate and source-to-drain voltages and current and threshold magnitudes. For device $k=1,2$, write $I_{Dk}=W_k f$, where

$$
f=\begin{cases}
0, & V_{GS}\le V_t \quad \text{(cutoff)},\\[4pt]
\dfrac{k'}{L}\left[(V_{GS}-V_t)V_{DS}-\dfrac{V_{DS}^2}{2}\right],
& V_{GS}>V_t,\quad 0\le V_{DS}<V_{GS}-V_t \quad \text{(triode)},\\[8pt]
\dfrac{k'}{2L}(V_{GS}-V_t)^2,
& V_{GS}>V_t,\quad V_{DS}\ge V_{GS}-V_t \quad \text{(saturation)}.
\end{cases}
$$

The region conditions and $f$ depend on the common bias and parameters, so both devices use the same branch and the same $f$. The shared drain node gives

$$
I_D=I_{D1}+I_{D2}=(W_1+W_2)f.
$$

A common saturation correction factor $1+\lambda V_{DS}$ preserves this width dependence. At a common operating point, $g_m$, $g_{mb}$, $1/r_o$ and the first-order capacitances proportional to width also add.

## Grading notes

- +2 for identifying the shared terminal voltages, establishing current proportionality to width across the operating regions (show at least triode and saturation) with common $V_t$ and $\lambda$, and summing the currents to obtain width $W_1+W_2$ at length $L$.
- +1 for showing the result in saturation or triode alone and explaining that the other region follows by the same argument, or for correctly adding $W/L$ with the shared voltages left implicit.
- 0 for asserting the result without a derivation.
- −2 for claiming that the equivalent length changes, that the equivalence fails in triode, or that the reciprocals of the widths should be added.
