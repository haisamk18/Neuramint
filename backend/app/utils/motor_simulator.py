import random

tool_wear = 0

def generate_motor_data():
    global tool_wear

    tool_wear += random.uniform(0.1, 1.5)

    rpm = random.randint(1200, 3200)

    torque = random.uniform(20, 90)

    air_temp = random.uniform(295, 340)

    process_temp = air_temp + random.uniform(5, 20)

    machine_type = random.choice([0, 1, 2])

    # Simulate dangerous conditions
    if torque > 75:
        rpm += random.randint(200, 500)

        process_temp += random.uniform(10, 25)

    return {
        "Type": machine_type,
        "air_temperature": round(air_temp, 2),
        "process_temperature": round(process_temp, 2),
        "rotational_speed": rpm,
        "torque": round(torque, 2),
        "tool_wear": round(tool_wear, 2)
    }