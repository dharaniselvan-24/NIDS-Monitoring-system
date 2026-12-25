from flask import Flask, render_template, request, redirect, url_for, session
import json
app = Flask(__name__)
app.secret_key = "nids_secret_key"

# Login credentials
USERNAME = "admin"
PASSWORD = "admin123"


# LOGIN PAGE
@app.route('/', methods=['GET', 'POST'])
@app.route('/login', methods=['GET', 'POST'])
def login():

    if request.method == 'POST':

        username = request.form.get('username')
        password = request.form.get('password')

        if username == USERNAME and password == PASSWORD:

            session['user'] = username

            return redirect(url_for('home'))

        else:
            return render_template(
                'login.html',
                error="Invalid Username or Password"
            )

    return render_template('login.html')


# DASHBOARD
@app.route('/index')
def home():

    if 'user' not in session:
        return redirect(url_for('login'))

    return render_template('index.html')


# MONITORING
@app.route('/monitoring')
def monitoring():

    if 'user' not in session:
        return redirect(url_for('login'))

    return render_template('monitoring.html')


# PACKETS
@app.route('/packets')
def packets():

    if 'user' not in session:
        return redirect(url_for('login'))

    return render_template('packets.html')


# ALERTS
@app.route('/alerts')
def alerts():

    if 'user' not in session:
        return redirect(url_for('login'))

    alerts_data = []

    with open('snort_alerts.txt', 'r') as file:
        lines = file.readlines()

        for line in lines:
            if line.strip() != "":
                alerts_data.append(line.strip())

    return render_template('alerts.html', alerts=alerts_data)
# ABOUT
@app.route('/about')
def about():

    if 'user' not in session:
        return redirect(url_for('login'))

    return render_template('about.html')


# LOGOUT
@app.route('/logout')
def logout():

    session.pop('user', None)

    return redirect(url_for('login'))


if __name__ == '__main__':
    app.run(debug=True)