// ========== 20 EJERCICIOS ==========
const ejercicios = {
    workana: [
        {
            id: 1,
            titulo: "Automatización de Correos",
            nivel: "facil",
            tech: "automatización",
            descripcion: "Crea una función que envíe correos desde un archivo CSV.",
            ejemplo: `import smtplib\nimport csv\n\ndef enviar_correos(archivo):\n    with open(archivo, 'r') as f:\n        reader = csv.reader(f)\n        for email in reader:\n            print(f"Enviando a {email[0]}")`,
            reto: "Completa la función para que envíe correos reales con smtplib.",
            skills: ["Python", "CSV", "SMTP"],
            codigo_inicial: `import smtplib\nimport csv\n\ndef enviar_correos(archivo):\n    # Tu código aquí\n    pass`
        },
        {
            id: 2,
            titulo: "Web Scraper de Precios",
            nivel: "facil",
            tech: "web",
            descripcion: "Extrae precios de productos de una página web.",
            ejemplo: `import requests\nfrom bs4 import BeautifulSoup\n\ndef extraer_precios(url):\n    response = requests.get(url)\n    soup = BeautifulSoup(response.text, 'html.parser')\n    return soup`,
            reto: "Completa la función para extraer el título y precio de cada producto.",
            skills: ["Requests", "BeautifulSoup"],
            codigo_inicial: `import requests\nfrom bs4 import BeautifulSoup\n\ndef extraer_precios(url):\n    # Tu código aquí\n    pass`
        },
        {
            id: 3,
            titulo: "Generador de Facturas",
            nivel: "medio",
            tech: "automatización",
            descripcion: "Genera facturas en PDF desde datos JSON.",
            ejemplo: `from reportlab.pdfgen import canvas\nimport json\n\ndef generar_factura(datos_json):\n    with open(datos_json, 'r') as f:\n        datos = json.load(f)\n    c = canvas.Canvas("factura.pdf")\n    c.drawString(100, 750, f"Factura: {datos['numero']}")`,
            reto: "Completa el código para que genere una factura con todos los datos.",
            skills: ["JSON", "PDF", "ReportLab"],
            codigo_inicial: `from reportlab.pdfgen import canvas\nimport json\n\ndef generar_factura(datos_json):\n    # Tu código aquí\n    pass`
        },
        {
            id: 4,
            titulo: "Bot de WhatsApp",
            nivel: "medio",
            tech: "automatización",
            descripcion: "Crea un bot que responda mensajes automáticos.",
            ejemplo: `from twilio.rest import Client\n\ndef enviar_mensaje(numero, mensaje):\n    client = Client('sid', 'token')\n    client.messages.create(body=mensaje, to=numero)`,
            reto: "Completa la función para que funcione correctamente con Twilio.",
            skills: ["APIs", "Twilio"],
            codigo_inicial: `from twilio.rest import Client\n\ndef enviar_mensaje(numero, mensaje):\n    # Tu código aquí\n    pass`
        },
        {
            id: 5,
            titulo: "Dashboard de Ventas",
            nivel: "dificil",
            tech: "web",
            descripcion: "Crea un dashboard de ventas con Flask y gráficos.",
            ejemplo: `from flask import Flask, render_template\nimport pandas as pd\n\napp = Flask(__name__)\n\n@app.route('/')\ndef dashboard():\n    datos = pd.read_csv('ventas.csv')\n    return render_template('dashboard.html', datos=datos)`,
            reto: "Completa el código para mostrar gráficos con Chart.js.",
            skills: ["Flask", "Pandas", "JavaScript"],
            codigo_inicial: `from flask import Flask, render_template\nimport pandas as pd\n\napp = Flask(__name__)\n\n@app.route('/')\ndef dashboard():\n    # Tu código aquí\n    pass`
        },
        {
            id: 6,
            titulo: "Backup Automático",
            nivel: "facil",
            tech: "automatización",
            descripcion: "Crea un script que haga respaldos de archivos.",
            ejemplo: `import shutil\nimport os\n\ndef respaldar(origen, destino):\n    shutil.copytree(origen, destino)`,
            reto: "Agrega compresión ZIP y fechas a los respaldos.",
            skills: ["Archivos", "ZIP", "Automation"],
            codigo_inicial: `import shutil\nimport os\n\ndef respaldar(origen, destino):\n    # Tu código aquí\n    pass`
        },
        {
            id: 7,
            titulo: "API REST de Tareas",
            nivel: "medio",
            tech: "api",
            descripcion: "Crea una API REST con Flask para gestionar tareas.",
            ejemplo: `from flask import Flask, request, jsonify\n\napp = Flask(__name__)\ntareas = []\n\n@app.route('/tareas', methods=['GET'])\ndef obtener_tareas():\n    return jsonify(tareas)`,
            reto: "Añade POST, PUT y DELETE para las tareas.",
            skills: ["Flask", "REST API"],
            codigo_inicial: `from flask import Flask, request, jsonify\n\napp = Flask(__name__)\ntareas = []\n\n@app.route('/tareas', methods=['GET'])\ndef obtener_tareas():\n    # Tu código aquí\n    pass`
        },
        {
            id: 8,
            titulo: "Sistema de Tickets",
            nivel: "dificil",
            tech: "api",
            descripcion: "Crea un sistema de tickets de soporte con Flask y SQLAlchemy.",
            ejemplo: `from flask import Flask\nfrom flask_sqlalchemy import SQLAlchemy\n\napp = Flask(__name__)\ndb = SQLAlchemy(app)\n\nclass Ticket(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    titulo = db.Column(db.String(100))`,
            reto: "Añade autenticación y sistema de comentarios.",
            skills: ["Flask", "SQLAlchemy", "BD"],
            codigo_inicial: `from flask import Flask\nfrom flask_sqlalchemy import SQLAlchemy\n\napp = Flask(__name__)\ndb = SQLAlchemy(app)\n\nclass Ticket(db.Model):\n    # Tu código aquí\n    pass`
        },
        {
            id: 9,
            titulo: "Scraper de Ofertas de Empleo",
            nivel: "medio",
            tech: "web",
            descripcion: "Extrae ofertas de trabajo de LinkedIn o Indeed.",
            ejemplo: `import requests\nfrom bs4 import BeautifulSoup\n\ndef scraper_ofertas(url):\n    response = requests.get(url)\n    soup = BeautifulSoup(response.text, 'html.parser')\n    return soup.find_all('div', class_='job')`,
            reto: "Extrae título, empresa y ubicación de cada oferta.",
            skills: ["Scraping", "Requests"],
            codigo_inicial: `import requests\nfrom bs4 import BeautifulSoup\n\ndef scraper_ofertas(url):\n    # Tu código aquí\n    pass`
        },
        {
            id: 10,
            titulo: "Informe Automático de Marketing",
            nivel: "dificil",
            tech: "automatización",
            descripcion: "Genera un informe semanal de marketing en Excel.",
            ejemplo: `import pandas as pd\n\ndef generar_informe(datos):\n    df = pd.DataFrame(datos)\n    df.to_excel('informe.xlsx', index=False)`,
            reto: "Añade gráficos y tablas dinámicas al informe.",
            skills: ["Pandas", "Excel", "Automation"],
            codigo_inicial: `import pandas as pd\n\ndef generar_informe(datos):\n    # Tu código aquí\n    pass`
        }
    ],
    cybersecurity: [
        {
            id: 11,
            titulo: "Escáner de Puertos",
            nivel: "facil",
            tech: "redes",
            descripcion: "Crea un escáner que detecte puertos abiertos.",
            ejemplo: `import socket\n\ndef escanear(ip, puertos):\n    for puerto in puertos:\n        sock = socket.socket()\n        sock.settimeout(1)\n        resultado = sock.connect_ex((ip, puerto))\n        if resultado == 0:\n            print(f"Puerto {puerto} abierto")`,
            reto: "Añade detección de banners y guarda resultados en JSON.",
            skills: ["Sockets", "Redes"],
            codigo_inicial: `import socket\n\ndef escanear(ip, puertos):\n    # Tu código aquí\n    pass`
        },
        {
            id: 12,
            titulo: "Analizador de Logs",
            nivel: "facil",
            tech: "forensic",
            descripcion: "Analiza logs de Apache y detecta errores.",
            ejemplo: `def analizar_logs(archivo):\n    with open(archivo, 'r') as f:\n        for linea in f:\n            if '404' in linea:\n                print(linea)`,
            reto: "Cuenta cuántas veces aparece cada código de error.",
            skills: ["Logs", "Regex"],
            codigo_inicial: `def analizar_logs(archivo):\n    # Tu código aquí\n    pass`
        },
        {
            id: 13,
            titulo: "Generador de Contraseñas",
            nivel: "facil",
            tech: "crypto",
            descripcion: "Crea un generador de contraseñas seguras.",
            ejemplo: `import secrets\nimport string\n\ndef generar(longitud):\n    chars = string.ascii_letters + string.digits + string.punctuation\n    return ''.join(secrets.choice(chars) for _ in range(longitud))`,
            reto: "Añade verificación de complejidad (mayúscula, número, símbolo).",
            skills: ["Crypto", "Seguridad"],
            codigo_inicial: `import secrets\nimport string\n\ndef generar(longitud):\n    # Tu código aquí\n    pass`
        },
        {
            id: 14,
            titulo: "Detector de Phishing",
            nivel: "medio",
            tech: "forensic",
            descripcion: "Detecta correos sospechosos de phishing.",
            ejemplo: `def detectar_phishing(correo):\n    palabras = ['urgente', 'cuenta', 'verificar']\n    encontradas = [p for p in palabras if p in correo.lower()]\n    return encontradas`,
            reto: "Añade verificación de enlaces sospechosos.",
            skills: ["Regex", "Seguridad"],
            codigo_inicial: `def detectar_phishing(correo):\n    # Tu código aquí\n    pass`
        },
        {
            id: 15,
            titulo: "Cifrado AES",
            nivel: "medio",
            tech: "crypto",
            descripcion: "Implementa cifrado y descifrado AES.",
            ejemplo: `from cryptography.fernet import Fernet\n\ndef cifrar(texto, clave):\n    f = Fernet(clave)\n    return f.encrypt(texto.encode())`,
            reto: "Añade generación de clave y guardado seguro.",
            skills: ["Crypto", "Seguridad"],
            codigo_inicial: `from cryptography.fernet import Fernet\n\ndef cifrar(texto, clave):\n    # Tu código aquí\n    pass`
        },
        {
            id: 16,
            titulo: "Sniffer de Paquetes",
            nivel: "dificil",
            tech: "redes",
            descripcion: "Crea un sniffer que capture tráfico HTTP.",
            ejemplo: `from scapy.all import sniff\n\ndef capturar_paquetes():\n    sniff(filter='port 80', prn=lambda x: x.summary())`,
            reto: "Extrae URL y datos POST de las peticiones.",
            skills: ["Scapy", "Redes"],
            codigo_inicial: `from scapy.all import sniff\n\ndef capturar_paquetes():\n    # Tu código aquí\n    pass`
        },
        {
            id: 17,
            titulo: "Monitoreo de Archivos",
            nivel: "medio",
            tech: "forensic",
            descripcion: "Monitorea cambios en archivos del sistema.",
            ejemplo: `import hashlib\n\ndef calcular_hash(archivo):\n    with open(archivo, 'rb') as f:\n        return hashlib.sha256(f.read()).hexdigest()`,
            reto: "Detecta cambios y guarda logs de modificaciones.",
            skills: ["Hashing", "Monitoreo"],
            codigo_inicial: `import hashlib\n\ndef calcular_hash(archivo):\n    # Tu código aquí\n    pass`
        },
        {
            id: 18,
            titulo: "Escáner de Vulnerabilidades Web",
            nivel: "dificil",
            tech: "web",
            descripcion: "Escanea sitios web en busca de vulnerabilidades.",
            ejemplo: `import requests\n\ndef escanear_xss(url):\n    payload = '<script>alert(1)</script>'\n    response = requests.get(f'{url}?q={payload}')\n    if payload in response.text:\n        return 'Vulnerable a XSS'`,
            reto: "Añade detección de SQL Injection y LFI.",
            skills: ["OWASP", "Seguridad Web"],
            codigo_inicial: `import requests\n\ndef escanear_xss(url):\n    # Tu código aquí\n    pass`
        },
        {
            id: 19,
            titulo: "Descifrado de Hashes",
            nivel: "medio",
            tech: "crypto",
            descripcion: "Implementa un ataque de diccionario para MD5.",
            ejemplo: `import hashlib\n\ndef crack_md5(hash_objetivo, diccionario):\n    with open(diccionario, 'r') as f:\n        for palabra in f:\n            if hashlib.md5(palabra.strip().encode()).hexdigest() == hash_objetivo:\n                return palabra.strip()`,
            reto: "Añade variaciones de mayúsculas y números.",
            skills: ["Hashing", "Crypto"],
            codigo_inicial: `import hashlib\n\ndef crack_md5(hash_objetivo, diccionario):\n    # Tu código aquí\n    pass`
        },
        {
            id: 20,
            titulo: "Sistema de Honeypot",
            nivel: "dificil",
            tech: "web",
            descripcion: "Crea un honeypot que capture intentos de ataque.",
            ejemplo: `from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.route('/login', methods=['POST'])\ndef login():\n    datos = request.json\n    print(f"Intento de login: {datos}")\n    return 'Error', 401`,
            reto: "Guarda los intentos en una base de datos y detecta patrones.",
            skills: ["Flask", "Logging", "Seguridad"],
            codigo_inicial: `from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.route('/login', methods=['POST'])\ndef login():\n    # Tu código aquí\n    pass`
        }
    ]
};

// ========== ESTADO ==========
let xp = 0;
let completados = new Set();
let racha = 0;
let ultimo_dia = null;
let pyodide = null;
let editor = null;
let editorInicializado = false;

// ========== RENDERIZAR EJERCICIOS ==========
function renderizarEjercicios(categoria, contenedorId, nivelFiltro = 'all') {
    const contenedor = document.getElementById(contenedorId);
    let lista = ejercicios[categoria] || [];
    
    if (nivelFiltro !== 'all') {
        lista = lista.filter(e => e.nivel === nivelFiltro);
    }
    
    if (lista.length === 0) {
        contenedor.innerHTML = `<div style="text-align:center; padding:40px; color:#888;">🔍 No hay ejercicios</div>`;
        return;
    }
    
    contenedor.innerHTML = lista.map(ej => {
        const completado = completados.has(`${categoria}-${ej.id}`);
        return `
            <div class="exercise-card ${completado ? 'completado' : ''}" 
                 onclick="abrirModal('${categoria}', ${ej.id})">
                <div class="card-header">
                    <span class="badge ${ej.nivel}">${ej.nivel.toUpperCase()}</span>
                    <span class="badge-tech">${ej.tech}</span>
                    ${completado ? '<span style="margin-left:auto; color:#2ecc71;">✅</span>' : ''}
                </div>
                <h3>${ej.titulo}</h3>
                <p>${ej.descripcion}</p>
                <div class="tags">
                    ${ej.skills.map(s => `<span>#${s}</span>`).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function renderizarTodos() {
    const nivel = document.getElementById('filter-level').value;
    renderizarEjercicios('workana', 'workana-list', nivel);
    renderizarEjercicios('cybersecurity', 'cyber-list', nivel);
}

// ========== TABS ==========
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        this.classList.add('active');
        document.getElementById(this.dataset.tab).classList.add('active');
        if (this.dataset.tab === 'progress') mostrarProgreso();
    });
});

// ========== FILTROS ==========
document.getElementById('filter-level').addEventListener('change', renderizarTodos);

// ========== EJERCICIO ALEATORIO ==========
document.getElementById('btn-random').addEventListener('click', function() {
    const todas = [];
    for (let cat in ejercicios) {
        ejercicios[cat].forEach(ej => todas.push({ ...ej, categoria: cat }));
    }
    const random = todas[Math.floor(Math.random() * todas.length)];
    abrirModal(random.categoria, random.id);
});

// ========== RESET PROGRESO ==========
document.getElementById('btn-reset').addEventListener('click', function() {
    if (confirm('¿Seguro que quieres reiniciar todo tu progreso?')) {
        localStorage.removeItem('pythonBootcamp');
        xp = 0;
        completados = new Set();
        racha = 0;
        ultimo_dia = null;
        document.getElementById('xp').textContent = 0;
        document.getElementById('completados').textContent = 0;
        document.getElementById('racha').textContent = 0;
        renderizarTodos();
        alert('🔄 Progreso reiniciado');
    }
});

// ========== MODAL CON EDITOR PROFESIONAL ==========
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

function abrirModal(categoria, id) {
    const ejercicio = ejercicios[categoria].find(e => e.id === id);
    if (!ejercicio) return;
    
    const completado = completados.has(`${categoria}-${id}`);
    const codigoInicial = ejercicio.codigo_inicial || ejercicio.ejemplo;
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${ejercicio.titulo}</h2>
            <div>
                <span class="badge ${ejercicio.nivel}">${ejercicio.nivel.toUpperCase()}</span>
                <span class="badge-tech">${ejercicio.tech}</span>
                <span class="badge-tech">⏱️ 2-3h</span>
            </div>
        </div>
        
        <div class="descripcion">
            <p>${ejercicio.descripcion}</p>
        </div>
        
        <div class="reto">
            <p><strong>🎯 Tu reto:</strong> ${ejercicio.reto}</p>
        </div>
        
        <h4>💻 Escribe tu código aquí:</h4>
        <div class="editor-wrapper">
            <textarea id="codigo-editor">${codigoInicial}</textarea>
        </div>
        
        <div class="btn-group">
            <button class="btn-ejecutar" onclick="ejecutarCodigo()">▶️ Ejecutar</button>
            <button class="btn-solucion" onclick="mostrarSolucion()">💡 Ver solución</button>
            ${!completado ? `<button class="btn-completar" onclick="completarEjercicio('${categoria}', ${ejercicio.id})">✅ Completar (+10 XP)</button>` : 
            `<div class="completado-box">✅ ¡Completado! (+10 XP)</div>`}
        </div>
        
        <div id="output-container" style="display:none; margin-top:15px;">
            <h4>📤 Salida:</h4>
            <div id="output"></div>
        </div>
        
        <div id="solucion-container" style="display:none; margin-top:15px;">
            <h4>💡 Solución:</h4>
            <div class="codigo-ejemplo">${ejercicio.ejemplo}</div>
        </div>
        
        <div style="margin-top:20px; padding-top:20px; border-top:1px solid rgba(255,255,255,0.05);">
            <h4>🛠️ Habilidades:</h4>
            <div class="tags">
                ${ejercicio.skills.map(s => `<span>#${s}</span>`).join('')}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Inicializar CodeMirror después de que el DOM esté listo
    setTimeout(() => {
        inicializarEditor();
    }, 100);
}

// ========== INICIALIZAR EDITOR PROFESIONAL ==========
function inicializarEditor() {
    const textarea = document.getElementById('codigo-editor');
    if (!textarea) return;
    
    // Si ya hay un editor, destruirlo
    if (editor) {
        editor.toTextArea();
        editor = null;
    }
    
    // Crear nuevo editor con CodeMirror
    editor = CodeMirror.fromTextArea(textarea, {
        mode: 'python',
        theme: 'dracula',
        lineNumbers: true,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        lineWrapping: true,
        matchBrackets: true,
        autoCloseBrackets: true,
        foldGutter: true,
        gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter', 'CodeMirror-lint-markers'],
        lint: {
            python: true
        },
        extraKeys: {
            "Ctrl-Space": "autocomplete",
            "Tab": function(cm) {
                cm.replaceSelection("    ", "end");
            }
        }
    });
    
    // Autoajustar altura
    editor.setSize(null, 300);
    
    // Focus en el editor
    editor.focus();
    editor.setCursor(editor.lineCount(), 0);
}

// ========== EJECUTAR CÓDIGO ==========
async function ejecutarCodigo() {
    if (!editor) {
        alert('❌ El editor no está inicializado');
        return;
    }
    
    const codigo = editor.getValue();
    const outputContainer = document.getElementById('output-container');
    const output = document.getElementById('output');
    
    outputContainer.style.display = 'block';
    output.textContent = '⏳ Ejecutando...';
    output.className = 'loading';
    
    try {
        // Inicializar Pyodide si no está listo
        if (!pyodide) {
            output.textContent = '⏳ Cargando Python en el navegador...';
            pyodide = await loadPyodide({
                indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/'
            });
        }
        
        // Ejecutar el código
        const resultado = await pyodide.runPythonAsync(codigo);
        const salida = resultado !== undefined ? String(resultado) : '✅ Código ejecutado correctamente (sin salida)';
        output.textContent = salida;
        output.className = '';
        output.style.color = '#2ecc71';
    } catch (error) {
        output.textContent = `❌ Error:\n${error.message}`;
        output.className = 'error';
    }
}

// ========== MOSTRAR SOLUCIÓN ==========
function mostrarSolucion() {
    const container = document.getElementById('solucion-container');
    if (container) {
        container.style.display = container.style.display === 'none' ? 'block' : 'none';
    }
}

// ========== COMPLETAR EJERCICIO ==========
function completarEjercicio(categoria, id) {
    const key = `${categoria}-${id}`;
    if (!completados.has(key)) {
        completados.add(key);
        xp += 10;
        
        // Actualizar racha
        const hoy = new Date().toISOString().split('T')[0];
        if (!ultimo_dia || (new Date(hoy) - new Date(ultimo_dia)) > 86400000) {
            racha = 1;
        } else if (ultimo_dia !== hoy) {
            racha++;
        }
        ultimo_dia = hoy;
        
        document.getElementById('xp').textContent = xp;
        document.getElementById('completados').textContent = completados.size;
        document.getElementById('racha').textContent = racha;
        
        guardarProgreso();
        modal.style.display = 'none';
        renderizarTodos();
        
        alert(`🎉 ¡Excelente! +10 XP\n🔥 Racha: ${racha} días`);
    }
}

// ========== PROGRESO ==========
function mostrarProgreso() {
    const container = document.getElementById('progress-content');
    const total = Object.values(ejercicios).reduce((acc, arr) => acc + arr.length, 0);
    const completadosTotal = completados.size;
    const porcentaje = total > 0 ? Math.round((completadosTotal / total) * 100) : 0;
    
    // Estadísticas por categoría
    let workanaTotal = ejercicios.workana.length;
    let workanaComp = ejercicios.workana.filter(e => completados.has(`workana-${e.id}`)).length;
    let cyberTotal = ejercicios.cybersecurity.length;
    let cyberComp = ejercicios.cybersecurity.filter(e => completados.has(`cybersecurity-${e.id}`)).length;
    
    container.innerHTML = `
        <div class="progress-grid">
            <div class="progress-card">
                <h3>📊 Resumen General</h3>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: ${porcentaje}%; background: linear-gradient(90deg, #f7971e, #ffd200);">
                        ${porcentaje}%
                    </div>
                </div>
                <p>${completadosTotal} de ${total} ejercicios completados</p>
                <p>🏆 XP: ${xp} | 🔥 Racha: ${racha} días</p>
            </div>
            
            <div class="progress-card">
                <h3>📂 Por Categoría</h3>
                <div style="margin:10px 0;">
                    <span>💼 Workana: ${workanaComp}/${workanaTotal}</span>
                    <div class="progress-bar-container" style="height:8px;">
                        <div class="progress-bar" style="width: ${workanaTotal > 0 ? Math.round((workanaComp/workanaTotal)*100) : 0}%; background: #2ecc71; height:8px;"></div>
                    </div>
                </div>
                <div style="margin:10px 0;">
                    <span>🔒 Ciberseguridad: ${cyberComp}/${cyberTotal}</span>
                    <div class="progress-bar-container" style="height:8px;">
                        <div class="progress-bar" style="width: ${cyberTotal > 0 ? Math.round((cyberComp/cyberTotal)*100) : 0}%; background: #f39c12; height:8px;"></div>
                    </div>
                </div>
            </div>
            
            <div class="progress-card">
                <h3>🏅 Logros</h3>
                <div style="display:flex; flex-wrap:wrap; gap:10px;">
                    ${completadosTotal >= 5 ? '<span class="achievement">🏅 5 ejercicios</span>' : ''}
                    ${completadosTotal >= 10 ? '<span class="achievement">🏅 10 ejercicios</span>' : ''}
                    ${completadosTotal >= 15 ? '<span class="achievement">🏅 15 ejercicios</span>' : ''}
                    ${completadosTotal >= 20 ? '<span class="achievement">👑 ¡Completaste todo!</span>' : ''}
                    ${racha >= 3 ? '<span class="achievement">🔥 Racha de 3 días</span>' : ''}
                    ${racha >= 7 ? '<span class="achievement">🔥 Racha de 7 días</span>' : ''}
                    ${xp >= 50 ? '<span class="achievement">⭐ 50 XP</span>' : ''}
                    ${xp >= 100 ? '<span class="achievement">⭐ 100 XP</span>' : ''}
                    ${xp >= 200 ? '<span class="achievement">⭐ 200 XP</span>' : ''}
                </div>
                ${completadosTotal === 0 ? '<p style="color:#888;">Completa ejercicios para desbloquear logros</p>' : ''}
            </div>
        </div>
    `;
}

// ========== CERRAR MODAL ==========
closeBtn.onclick = () => {
    modal.style.display = 'none';
    if (editor) {
        editor.toTextArea();
        editor = null;
    }
};

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
        if (editor) {
            editor.toTextArea();
            editor = null;
        }
    }
};

// ========== GUARDAR PROGRESO ==========
function guardarProgreso() {
    localStorage.setItem('pythonBootcamp', JSON.stringify({
        xp: xp,
        completados: Array.from(completados),
        racha: racha,
        ultimo_dia: ultimo_dia
    }));
}

function cargarProgreso() {
    const saved = localStorage.getItem('pythonBootcamp');
    if (saved) {
        const data = JSON.parse(saved);
        xp = data.xp || 0;
        completados = new Set(data.completados || []);
        racha = data.racha || 0;
        ultimo_dia = data.ultimo_dia || null;
        document.getElementById('xp').textContent = xp;
        document.getElementById('completados').textContent = completados.size;
        document.getElementById('racha').textContent = racha;
    }
}

// ========== INICIAR ==========
cargarProgreso();
renderizarTodos();
console.log('🐍 Python Bootcamp PRO cargado. 20 ejercicios listos!');
console.log(`✅ ${completados.size} ejercicios completados`);
console.log(`🏆 ${xp} XP acumulados`);
console.log(`🔥 Racha: ${racha} días`);