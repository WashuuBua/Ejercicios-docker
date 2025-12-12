from datetime import datetime
import time

print("¡Aplicación Python iniciada en Docker!")
contador = 0
while True:
    contador += 1
    print(f"Contador: {contador} - Hora: {datetime.now()}")
    time.sleep(5)