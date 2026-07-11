import random


carter_power =random.randint(1,200)
portable_power = random.randint(1,100)

print("Carter", carter_power)
print("portable",portable_power)


if carter_power > portable_power:
    print("Carter efe wins !!")
elif portable_power > carter_power :
    print("portable wins !!")
else:
    print("Draw!")

