# Detailed solution - A162

The circuit is symmetric, so a purely differential input can be analyzed with one half circuit: the common source node of M1–M2 is an ac ground and each output sees its input transistor loaded by a fixed-gate current source. The differential gain and output resistance then follow from the half circuit.

### Step 1 — Half circuit and small-signal parameters

M5 (X2) mirrors $2I_{BIAS}$ into the tail and M3, M4 (X1) mirror $I_{BIAS}$ each, so M1–M4 all carry approximately $I_{BIAS}$. Differentiating the saturation model $i_D=\frac{K'W}{2L}(v_{GS}-V_T)^2(1+\lambda v_{DS})$ and applying the standard first-order approximation $\lambda V_{DS}\ll 1$ gives:

$$
g_{m1}=g_{m2}=\sqrt{2K'_N(W/L)_1I_{BIAS}},\qquad g_{ds1}=g_{ds2}=\lambda_1I_{BIAS},\qquad g_{ds3}=g_{ds4}=\lambda_3I_{BIAS}.
$$

With a purely differential input $v_1=v_{in}/2$ and $v_2=-v_{in}/2$, symmetry forces the common-source node voltage to remain at ac ground ($v_s=0$, regardless of M5's finite output resistance $r_{ds5}$ or M1/M2 body effect). M3 and M4 have their gates tied to the fixed bias line from diode-connected M7, so each acts only as its output resistance $r_{ds3}$. The half circuit for $v_3$ is therefore a common-source stage: M1 with gate signal $v_{in}/2$, its source grounded, and its drain loaded by $r_{ds3}$, giving a total output-node resistance $r_{ds1}\parallel r_{ds3}$.

### Step 2 — Differential voltage gain

KCL at node 3 (M1's signal current $g_{m1}v_{in}/2$ drawn out of the node, returned through $g_{ds1}+g_{ds3}$):

$$
v_3=-\frac{g_{m1}(v_{in}/2)}{g_{ds1}+g_{ds3}},\qquad
v_4=+\frac{g_{m2}(v_{in}/2)}{g_{ds2}+g_{ds4}} .
$$

Subtracting, with matched halves,

$$
\frac{v_{out}}{v_{in}}=\frac{v_3-v_4}{v_{in}}=-\frac{g_{m1}}{g_{ds1}+g_{ds3}}
=-\frac{\sqrt{2K'_N(W/L)_1I_{BIAS}}}{(\lambda_1+\lambda_3)I_{BIAS}}
=-\sqrt{\frac{2K'_N(W/L)_1}{I_{BIAS}(\lambda_1+\lambda_3)^2}} .
$$

The gain falls as $1/\sqrt{I_{BIAS}}$. Each single-ended output carries half of this; the differential output gives the full $g_{m1}/(g_{ds1}+g_{ds3})$, the same as a current-mirror-load stage's single-ended output.

### Step 3 — Differential output resistance

With the inputs at ac ground ($v_1=v_2=0$), apply a differential test current $i_t$ entering node 3 and leaving node 4. By symmetry, the M1–M2 common-source node is an ac virtual ground ($v_s=0$, independent of $r_{ds5}$), so each half circuit presents $r_{ds1}\parallel r_{ds3}=1/(g_{ds1}+g_{ds3})$ to ac ground ($v_3=+i_t/(g_{ds1}+g_{ds3})$ and $v_4=-i_t/(g_{ds1}+g_{ds3})$). Between the two output terminals, the two half-circuit resistances are in series:

$$
R_{out}=\frac{v_3-v_4}{i_t}=\frac{2}{g_{ds1}+g_{ds3}}=\frac{2}{I_{BIAS}(\lambda_1+\lambda_3)} .
$$
