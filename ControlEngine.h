#ifndef CONTROL_ENGINE_H
#define CONTROL_ENGINE_H

#include "Sensors.h"

// Structure to hold output control signals
struct SystemOutputs {
    int pump_state;     // P: 1 = ON, 0 = OFF
    int alarm_state;    // A: 1 = ALARM, 0 = NORMAL
    int led_S0;         // Status indicator LED 0
    int led_S1;         // Status indicator LED 1
    int led_S2;         // Status indicator LED 2
    int led_S3;         // Status indicator LED 3
};

// Evaluates next system output using combinational and sequential logic
SystemOutputs process_control_logic(SensorBus sensors, int current_pump_state);

#endif // CONTROL_ENGINE_H