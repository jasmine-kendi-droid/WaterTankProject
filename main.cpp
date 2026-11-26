#include <iostream>
#include <iomanip>
#include <thread>
#include <chrono>

#include "Sensors.h"
#include "ControlEngine.h"

void display_dashboard(double water_level, SensorBus sensors, SystemOutputs outputs) {
    std::cout << "\033[2J\033[1H"; // Clear terminal screen
    std::cout << "=========================================================\n";
    std::cout << "   DIGITAL LOGIC AUTOMATED WATER TANK CONTROL SYSTEM     \n";
    std::cout << "=========================================================\n";
    std::cout << " Current Tank Level : " << std::fixed << std::setprecision(1) 
              << water_level << " %\n\n";

    std::cout << " --- SENSOR BUS STATUS --- \n";
    std::cout << " [S0] Low Level  (25%) : " << (sensors.S0 ? "[ON]" : "[OFF]") << "\n";
    std::cout << " [S1] Mid Level  (50%) : " << (sensors.S1 ? "[ON]" : "[OFF]") << "\n";
    std::cout << " [S2] High Level (90%) : " << (sensors.S2 ? "[ON]" : "[OFF]") << "\n";
    std::cout << " [S3] Overflow  (100%) : " << (sensors.S3 ? "[ON]" : "[OFF]") << "\n\n";

    std::cout << " --- CONTROL OUTPUTS --- \n";
    std::cout << " Water Pump (P) : " << (outputs.pump_state ? ">>> PUMPING [ON] <<<" : "--- SHUT OFF ---") << "\n";
    std::cout << " Alarm System (A): " << (outputs.alarm_state ? "*** EMERGENCY ALARM ***" : "NORMAL") << "\n";
    std::cout << "=========================================================\n";
    std::cout << " Controls: [F] Fill | [D] Drain | [A] Auto-Sim | [Q] Quit\n";
    std::cout << " Select action: ";
}

int main() {
    double water_level = 0.0; // Start with empty tank
    int pump_state = 0;       // Initial pump state OFF

    char choice;
    bool running = true;

    while (running) {
        // Read current sensors
        SensorBus sensors = read_water_sensors(water_level);

        // Process logic system evaluation
        SystemOutputs outputs = process_control_logic(sensors, pump_state);
        pump_state = outputs.pump_state; // Update latch memory

        // Render visual UI dashboard
        display_dashboard(water_level, sensors, outputs);

        std::cin >> choice;

        switch (choice) {
            case 'f':
            case 'F':
                water_level += 15.0;
                if (water_level > 110.0) water_level = 110.0;
                break;

            case 'd':
            case 'D':
                water_level -= 15.0;
                if (water_level < 0.0) water_level = 0.0;
                break;

            case 'a':
            case 'A':
                // Run automated 10-step simulation filling sequence
                for (int i = 0; i < 12; ++i) {
                    sensors = read_water_sensors(water_level);
                    outputs = process_control_logic(sensors, pump_state);
                    pump_state = outputs.pump_state;
                    display_dashboard(water_level, sensors, outputs);

                    // Automatic fill/drain rate logic
                    if (outputs.pump_state == 1) {
                        water_level += 10.0;
                    } else {
                        water_level -= 10.0;
                    }
                    if (water_level < 0) water_level = 0;

                    std::this_thread::sleep_for(std::chrono::milliseconds(800));
                }
                break;

            case 'q':
            case 'Q':
                running = false;
                std::cout << "\nExiting simulation system...\n";
                break;

            default:
                break;
        }
    }

    return 0;
}