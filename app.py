from flask import Flask, render_template ,request, jsonify
import numpy as np 
import joblib

app = Flask(__name__)

#Cargar el modelo entrenado
modelo = joblib.load('modelo_digitos.pkl')

@app.route('/')
def index():
    return render_template('index.html')

#Ruta para recibir el vector
@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    #Obtener el vector del cuerpo de la solicitud
    vector = np.array(data['vector']).reshape(1, -1) #Convertir a un arreglo de numpy
    #print(vector)
    #Hacer la predicción
    pred = modelo.predict(vector)

    return jsonify({'digit': int(pred[0])})

if __name__ == '__main__':
    app.run(debug=True)