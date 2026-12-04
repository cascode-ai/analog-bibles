# Golden Solution - R235

## Reference answer

A $+100\ \mathrm{mV}$ bias error raises $I_{out}$ by about $2.7\ \mu\mathrm A$ (0.9%). A $-100\ \mathrm{mV}$ error lowers it by about the same amount, with $P$ held fixed and both output devices saturated.

The source of $M_3$ follows $V_b$ closely, so $\Delta V_Y\approx\Delta V_b$. The mirror gates stay fixed at $V_X$. Starting from $V_Y=V_X$,
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
=\frac{\lambda\Delta V_Y}{1+\lambda V_X}.
$$
Using $V_X\approx0.937\ \mathrm V$ gives about $\pm0.91\%$. Including the follower attenuation gives about $\pm0.89\%$.

## Grading notes

- +2: Mismatch about 0.9–1.0% (about 2.7–3 μA), using $\Delta V_{DS2}\approx\pm100\ \mathrm{mV}$ and the channel-length modulation factors.
- +1: Correct mechanism with a factor error within ±30%, or reports the percentage only.
- 0: Correct mechanism but takes $\Delta V_Y$ much smaller than 100 mV without justification.
- -2 if asserted as fact: Changes $V_{GS2}$ by 100 mV, claims zero mismatch due to the cascode, or uses an unrelated PMOS $\lambda$.
