# Golden Solution - G164

## Reference answer

The same expression holds with the signs explained below (assuming saturation square-law behavior and neglecting channel-length modulation). Because $V_{ov(1-2)} > 0$ for the n-channel input pair, the offset from $W_3 > W_4$ (at equal $L$) is **positive** (opposite to the p-input/n-mirror case).

- $V_{t1}-V_{t2}$ (coefficient $+1$): if $V_{t1} > V_{t2}$, $M_1$ conducts less at equal $V_{GS}$. A matched mirror requires equal currents, hence equal overdrives ($V_{GS1} - V_{t1} = V_{GS2} - V_{t2}$), so the gate of $M_1$ must be higher: $V_{G1} - V_{G2} = V_{t1} - V_{t2} > 0$.
- $V_{t(3-4)}\,g_{m3}/g_{m1}$ ($+$): for p-channel devices ($V_t < 0$), a less negative threshold gives larger overdrive $V_{SG} - |V_t| = V_{SG} + V_t$ and more current at a given $V_{SG}$. If $V_{t3} > V_{t4}$ (i.e., $|V_{t3}| < |V_{t4}|$), the diode-connected $M_3$ sets a common $V_{SG}$ at which $M_4$ carries less current: $|I_{D4}| \simeq |I_{D3}| - g_{m3}(V_{t3}-V_{t4})$. Balance ($I_{D2} = |I_{D4}|$, $I_{D1} = |I_{D3}|$) requires $I_{D1} - I_{D2} \simeq g_{m3}V_{t(3-4)} > 0$, so $V_{GS1} > V_{GS2}$ and $V_{G1} - V_{G2} \simeq +(g_{m3}/g_{m1})V_{t(3-4)} > 0$.
- $+\frac{V_{ov(1-2)}}{2}\frac{\Delta(W/L)_{(3-4)}}{(W/L)_{(3-4)}}$ ($+$ for $W_3 > W_4$): if $W_3 > W_4$ (at equal $L$), the mirror copies only the fraction $(W/L)_4/(W/L)_3 < 1$ of $I_{D1}$, so balance requires $I_{D2}$ smaller than $I_{D1}$ by the relative amount $\Delta(W/L)_{(3-4)}/(W/L)_{(3-4)}$. Hence $V_{GS2} < V_{GS1}$ and $V_{G1} - V_{G2} \simeq +\frac{V_{ov(1-2)}}{2}\frac{\Delta(W/L)_{(3-4)}}{(W/L)_{(3-4)}} > 0$, since $V_{ov(1-2)} > 0$.
- $-\frac{V_{ov(1-2)}}{2}\frac{\Delta(W/L)_{(1-2)}}{(W/L)_{(1-2)}}$ ($-$ for $W_1 > W_2$): if $W_1 > W_2$ (at equal $L$), $M_1$ conducts more at equal $V_{GS}$ by the relative amount $\Delta(W/L)_{(1-2)}/(W/L)_{(1-2)}$. Equal currents require $V_{GS1} < V_{GS2}$, so the gate of $M_1$ must be lower: $V_{G1} - V_{G2} \simeq -\frac{V_{ov(1-2)}}{2}\frac{\Delta(W/L)_{(1-2)}}{(W/L)_{(1-2)}} < 0$.
- The overdrive factor $V_{ov(1-2)}/2$ arises because in a square-law transistor ($g_m = 2I_D/V_{ov}$), a fractional current change $\delta$ requires $\Delta V_{GS} \simeq \delta\,V_{ov(1-2)}/2$. Compared with the p-input/n-mirror op amp, the two threshold terms keep the same signs, whereas the two $W/L$ terms flip sign because $V_{ov(1-2)}$ is now positive.

## Grading notes

+2: all four terms explained with correct directions and the conclusion that $W_3 > W_4$ now gives a positive offset (because $V_{ov(1-2)} > 0$ for the n-channel pair). +1: correct conclusion for $W_3 > W_4$ and most terms, one term's argument muddled. 0: only the $W_3 > W_4$ sign stated with a partial argument. -2 (asserted as fact): offset from $W_3 > W_4$ claimed negative for the n-input pair, or the threshold-term signs claimed to reverse because the mirror is p-channel without a correct argument.
