#include "ControlEngine.h"
#include "LogicGates.h"
#include "Sensors.h"

SystemOutputs process_control_logic(SensorBus sensors, int current_pump_state) {
    SystemOutputs outputs;

    // 1. Determine SET signal for SR Latch
    // Set = 1 when water level is below minimum (S0 is 0, so NOT(S0) is 1)
    int set_signal = not_gate(sensors.S0);

    // 2. Determine RESET signal for SR Latch
    // Reset = 1 when high sensor S2 triggers (Tank reaches 90%)
    int reset_signal = sensors.S2;

    // 3. Evaluate Pump state via SR Latch
    outputs.pump_state = sr_latch(set_signal, reset_signal, current_pump_state);

    // 4. Evaluate Emergency Alarm (A = S3 OR (S2 AND NOT(S0)))
    int sensor_fault = and_gate(sensors.S2, not_gate(sensors.S0));
    outputs.alarm_state = or_gate(sensors.S3, sensor_fault);

    // 5. LED Indicators mirror sensor inputs directly
    outputs.led_S0 = sensors.S0;
    outputs.led_S1 = sensors.S1;
    outputs.led_S2 = sensors.S2;
    outputs.led_S3 = sensors.S3;

    return outputs;
}