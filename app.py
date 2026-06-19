import os
import sqlite3
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__, static_folder='.', static_url_path='')
DATABASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'database.db')

def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    # Create users table matching the PRD database requirements
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username VARCHAR(255) NOT NULL,
            password VARCHAR(255) NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

# Initialize database
init_db()

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/api/login', methods=['POST'])
def login():
    try:
        data = request.get_json() or {}
        username = data.get('username', '').strip()
        password = data.get('password', '')

        # Server-side validation: prevent empty submissions
        if not username or not password:
            return jsonify({
                'success': False,
                'message': 'Username and Password are required.'
            }), 400

        # Password validation: must be exactly "raji"
        if password == 'raji':
            # Save user details to database
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute(
                'INSERT INTO users (username, password, created_at) VALUES (?, ?, ?)',
                (username, password, datetime.now().strftime('%Y-%m-%d %H:%M:%S'))
            )
            conn.commit()
            conn.close()

            return jsonify({
                'success': True,
                'message': 'Login Successful'
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': 'Wrong password. Try again.'
            }), 401

    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Server Error: {str(e)}'
        }), 500

@app.route('/api/users', methods=['GET'])
def get_users():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        # Fetch the most recent users first
        cursor.execute('SELECT id, username, password, created_at FROM users ORDER BY id DESC')
        rows = cursor.fetchall()
        conn.close()

        users_list = []
        for row in rows:
            users_list.append({
                'id': row['id'],
                'username': row['username'],
                'password': row['password'],
                'created_at': row['created_at']
            })

        return jsonify(users_list), 200
    except Exception as e:
        return jsonify({
            'error': f'Failed to retrieve users: {str(e)}'
        }), 500

if __name__ == '__main__':
    # Run the application on local port 5000
    app.run(debug=True, host='127.0.0.1', port=5000)
