#ifndef SENSORS_H
#define SENSORS_H

// Structure to hold binary states of all four tank sensors
struct SensorBus {
    int S0; // Low Level Sensor  (>= 25%)
    int S1; // Mid Level Sensor  (>= 50%)
    int S2; // High Level Sensor (>= 90% - Tank Full)
    int S3; // Emergency Sensor  (> 100% - Overflow)
};

// Function declaration to read level percentage and update sensor bus
SensorBus read_water_sensors(double water_level_percentage);

#endif // SENSORS_H