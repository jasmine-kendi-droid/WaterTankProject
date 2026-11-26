#include "Sensors.h"

SensorBus read_water_sensors(double water_level_percentage) {
    SensorBus sensors;

    // S0 activates when water reaches 25% or higher
    sensors.S0 = (water_level_percentage >= 25.0) ? 1 : 0;

    // S1 activates when water reaches 50% or higher
    sensors.S1 = (water_level_percentage >= 50.0) ? 1 : 0;

    // S2 activates when water reaches 90% or higher (Full threshold)
    sensors.S2 = (water_level_percentage >= 90.0) ? 1 : 0;

    // S3 activates if water exceeds 100% (Emergency overflow)
    sensors.S3 = (water_level_percentage > 100.0) ? 1 : 0;

    return sensors;
}