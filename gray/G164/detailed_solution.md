# Detailed solution - G164

Assume all four transistors operate in saturation following the square-law model, and neglect channel-length modulation ($\lambda = 0$). With a fixed tail current $I_{SS} = I_{D1} + I_{D2}$ and $I_{D1} = |I_{D3}|$, the first stage is balanced when $I_{D2}$ equals the current $|I_{D4}|$ mirrored from $I_{D1}$. For each mismatch, assume all other parameters match, find which input transistor must carry more current, and translate this into the sign of $V_{G1}-V_{G2}=V_{GS1}-V_{GS2}$. For the n-channel input pair, a higher gate voltage gives more current and $V_{ov(1-2)}=V_{GS}-V_t>0$; for the p-channel mirror ($V_t<0$), $|I_D|=\frac{1}{2}k_p'(W/L)(V_{SG}-|V_t|)^2=\frac{1}{2}k_p'(W/L)(V_{SG}+V_t)^2$, so a less negative threshold gives more current at a given $V_{SG}$. In a square-law transistor with nominal drain current $I_D\simeq I_{SS}/2$, a small fractional current change $\delta=\Delta I_D/I_D$ requires $\Delta V_{GS}\simeq \delta\,V_{ov}/2$, since $g_m=2I_D/V_{ov}$.

### Step 1 — Term $V_{t1}-V_{t2}$ (coefficient $+1$)

If $V_{t1}>V_{t2}$, $M_1$ conducts less than $M_2$ at equal $V_{GS}$. A perfectly matched mirror enforces $|I_{D4}|=|I_{D3}|$, so balance requires equal currents ($I_{D1}=I_{D2}$), i.e., equal overdrives $V_{GS1}-V_{t1}=V_{GS2}-V_{t2}$. Because $M_1$ and $M_2$ share the same source node,

$$
V_{G1}-V_{G2}=V_{GS1}-V_{GS2}=V_{t1}-V_{t2}>0 :
$$

the gate of $M_1$ must be raised to restore its current.

### Step 2 — Term $V_{t(3-4)}\,g_{m3}/g_{m1}$ (positive for $V_{t3}>V_{t4}$)

The diode-connected $M_3$ sets the common $V_{SG}$ for both mirror devices. Because p-channel thresholds are negative, $V_{t3}>V_{t4}$ means $|V_{t3}|<|V_{t4}|$ ($M_4$ has a more negative threshold), so $M_4$ has a smaller overdrive $V_{SG}+V_{t4}=(V_{SG}+V_{t3})-(V_{t3}-V_{t4})$ and copies less current:

$$
|I_{D4}|\simeq |I_{D3}|-g_{m3}(V_{t3}-V_{t4}).
$$

Balance ($I_{D1}=|I_{D3}|$, $I_{D2}=|I_{D4}|$) requires $I_{D1}-I_{D2}\simeq g_{m3}V_{t(3-4)}>0$, so $V_{GS2}<V_{GS1}$ and the gate of $M_1$ must be higher. An input voltage difference $\Delta V=V_{G1}-V_{G2}$ steers $\frac{1}{2}g_{m1}\Delta V$ from $M_2$ to $M_1$, creating a differential current $I_{D1}-I_{D2}\simeq g_{m1}\Delta V$; equating this to $g_{m3}V_{t(3-4)}$ gives

$$
V_{G1}-V_{G2}\simeq +\frac{g_{m3}}{g_{m1}}V_{t(3-4)}>0 .
$$

The mirror's threshold-induced current error is thus referred to the input through $g_{m1}$.

### Step 3 — Term $+\frac{V_{ov(1-2)}}{2}\frac{\Delta(W/L)_{(3-4)}}{(W/L)_{(3-4)}}$: sign for $W_3>W_4$

If $W_3>W_4$ (at equal $L$), $(W/L)_3>(W/L)_4$ and $\Delta(W/L)_{(3-4)}>0$. At equal $V_{SG}$ and $V_{t3}=V_{t4}$, the mirror copies only the fraction $(W/L)_4/(W/L)_3<1$ of $I_{D1}$, so balance requires $I_{D2}$ to be smaller than $I_{D1}$ by the relative amount

$$
\frac{I_{D1}-I_{D2}}{I_D}=\frac{|I_{D3}|-|I_{D4}|}{I_D}\simeq \frac{\Delta(W/L)_{(3-4)}}{(W/L)_{(3-4)}}>0 .
$$

Hence $V_{GS2}<V_{GS1}$ (the gate of $M_1$ is higher), and dividing $I_{D1}-I_{D2}$ by $g_{m1}=2I_D/V_{ov(1-2)}$ yields

$$
V_{G1}-V_{G2}\simeq \frac{I_{D1}-I_{D2}}{g_{m1}}\simeq +\frac{V_{ov(1-2)}}{2}\,\frac{\Delta(W/L)_{(3-4)}}{(W/L)_{(3-4)}}>0,
$$

since $V_{ov(1-2)}>0$ for the n-channel pair. The expression therefore predicts a **positive** offset for $W_3>W_4$, opposite to the p-input op amp with an n-channel mirror, where the same term is negative because $V_{ov(1-2)}<0$.

### Step 4 — Term $-\frac{V_{ov(1-2)}}{2}\frac{\Delta(W/L)_{(1-2)}}{(W/L)_{(1-2)}}$ (negative for $W_1>W_2$)

If $W_1>W_2$ (at equal $L$), $(W/L)_1>(W/L)_2$ and $\Delta(W/L)_{(1-2)}>0$. At equal $V_{GS}$, $M_1$ conducts more than $M_2$ by the relative amount $\Delta(W/L)_{(1-2)}/(W/L)_{(1-2)}$. Because a matched mirror requires equal currents ($I_{D1}=I_{D2}$), holding $I_D=\frac{1}{2}k_n'(W/L)V_{ov}^2$ constant gives $\frac{\Delta(W/L)_{(1-2)}}{(W/L)_{(1-2)}}+2\frac{V_{GS1}-V_{GS2}}{V_{ov(1-2)}}\simeq 0$. Thus $V_{GS1}<V_{GS2}$, and the gate of $M_1$ must be lower:

$$
V_{G1}-V_{G2}=V_{GS1}-V_{GS2}\simeq -\frac{V_{ov(1-2)}}{2}\,\frac{\Delta(W/L)_{(1-2)}}{(W/L)_{(1-2)}}<0 .
$$

### Step 5 — Summary

| Mismatch (others perfect) | Required unbalance | Sign of $V_{G1}-V_{G2}$ |
|---|---|---|
| $V_{t1}>V_{t2}$ | raise the weaker $M_1$ | $+$ |
| $V_{t3}>V_{t4}$ ($|V_{t3}|<|V_{t4}|$) | $M_2$ must conduct less | $+$ |
| $W_3>W_4$ (equal $L$) | $M_2$ must conduct less | $+$ |
| $W_1>W_2$ (equal $L$) | lower the stronger $M_1$ | $-$ |

The threshold terms keep the signs they have in the p-input case; the two $W/L$ terms reverse because the input overdrive $V_{ov(1-2)}$ is now positive.
