# Detailed Solution - G059

### Step 1 — Set up the small-signal model

Use the T model in Fig. 2 with $R_C$ open as specified. The base is at small-signal ground, $r_e=\alpha_0/g_m$ connects the emitter to the base, and $v_e$ is the emitter voltage relative to ground. The controlled current source $g_m v_e$ points from ground into the collector. Add $r_o$ directly between the collector and emitter.

To find the output resistance, set the independent small-signal input voltage to zero. The ideal voltage source then shorts the emitter to ground, so $v_e=0$. Both terminals of $r_e$ are at ground and its current is zero. The controlled current $g_m v_e$ is also zero.

### Step 2 — Write the collector node equation

Apply a small-signal test voltage $v_x$ from the collector to ground and define $i_x$ as the test current entering the collector. The test current and the controlled current enter the collector node. The current through $r_o$ from the collector to the emitter is $(v_x-v_e)/r_o$. Kirchhoff's current law gives

$$
i_x+g_m v_e=\frac{v_x-v_e}{r_o}.
$$

Substitute $v_e=0$ to obtain

$$
i_x=\frac{v_x}{r_o}.
$$

### Step 3 — Calculate the output resistance

The ideal input source keeps the emitter at small-signal ground as $v_x$ changes, so the change in test current comes entirely from $r_o$. The resistance looking into the collector is

$$
R_o=\frac{v_x}{i_x}=r_o.
$$
