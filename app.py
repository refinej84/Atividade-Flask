from flask import Flask, render_template, request
app = Flask(__name__)
@app.route('/')
def HOMEPAGE():
    return render_template('HOME.html')

@app.route('/pokedex')
def anninnha():
    return render_template('Anninha.html')

@app.route('/cadastro')
def cadastro():
    return render_template('Cadastro.html')

@app.route('/denuncia')
def denuncia():
    return render_template('Denuncia.html')

@app.route('/login')
def login():
    return render_template('login1.html')

@app.route('/pagina')
def pagina():
    return render_template('Pagina.html')

if __name__ == '__main__':
    app.run(debug=True)