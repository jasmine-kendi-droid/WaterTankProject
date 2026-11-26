#ifndef LOGIC_GATES_H
#define LOGIC_GATES_H

// ============================================================================
// MODULE 1: PRIMITIVE DIGITAL LOGIC GATE DECLARATIONS
// ============================================================================

// Inverter (NOT Gate)
int not_gate(int input_signal);

// 2-Input AND Gate
int and_gate(int input_a, int input_b);

// 2-Input OR Gate
int or_gate(int input_a, int input_b);

// SR Latch (Sequential Logic Memory Unit)
// S = Set signal, R = Reset signal, Q_prev = Previous Pump State
int sr_latch(int set_signal, int reset_signal, int previous_state);

#endif // LOGIC_GATES_H