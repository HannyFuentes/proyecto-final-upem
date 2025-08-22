// Año en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// ------------------ FUNCIONES QUE PUEDEN USARSE EN CUALQUIER PÁGINA ------------------

// CLIMA (OpenWeather)
const OPEN_WEATHER_KEY = '77db0705c59e6909c01503fe97a74199';
async function loadWeather(){
    const el = document.getElementById('weather-status');
    if(!el) return;
    try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=Ecatepec de Morelos,MX&appid=${encodeURIComponent(OPEN_WEATHER_KEY)}&units=metric&lang=es`;
        const r = await fetch(url);
        if(!r.ok) throw new Error('Respuesta no válida');
        const data = await r.json();
        const temp = Math.round(data.main.temp);
        const desc = data.weather?.[0]?.description ?? '';
        el.textContent = `${temp}°C, ${desc}`;
    }catch(e){
        el.textContent = 'No se pudo cargar el clima.';
    }
}
loadWeather();

// HORA ACTUAL
async function loadTime(){
    const el = document.getElementById('time-status');
    if(!el) return;
    try{
        const r = await fetch('https://worldtimeapi.org/api/timezone/America/Mexico_City');
        const data = await r.json();
        function render(){
            const now = new Date();
            el.textContent = now.toLocaleTimeString('es-MX', {hour12:false});
        }
        render();
        setInterval(render, 1000);
    }catch(e){
        el.textContent = 'No se pudo cargar la hora.';
    }
}
loadTime();

// ------------------ FUNCIONALIDAD ESPECÍFICA DE FORMULARIOS ------------------

// Calculadora de beca
const becaForm = document.getElementById('beca-form');
if (becaForm) {
    console.log('Script de la calculadora de beca cargado.');

    const especializadas = new Set([
        'Gastronomía', 'Criminalística', 'Criminología', 'Odontología', 'Terapia Física y Rehabilitación'
    ]);
    function costoBase(modalidad, esEspecializada){
        if(!esEspecializada){
            return modalidad === 'Escolarizada' ? 2800 : 3200;
        }else{
            return modalidad === 'Escolarizada' ? 4000 : 4300;
        }
    }
    function porcentajeBeca(prom){
        if(prom >= 9) return 0.35;
        if(prom >= 8) return 0.25;
        if(prom >= 7) return 0.10;
        return 0.0;
    }
    becaForm.addEventListener('submit', (e)=>{
        e.preventDefault(); 
        
        console.log('Formulario enviado, calculando beca...');
        const carrera = document.getElementById('carrera').value;
        const modalidad = document.getElementById('modalidad').value;
        const promedio = parseFloat(document.getElementById('promedio').value);
        if(Number.isNaN(promedio) || promedio < 0 || promedio > 10){
            alert('Ingresa un promedio entre 0 y 10');
            return;
        }
        const esEsp = especializadas.has(carrera);
        const base = costoBase(modalidad, esEsp);
        const p = porcentajeBeca(promedio);
        const beca = base * p;
        const final = base - beca;
        const mxn = n => `$${n.toLocaleString('es-MX', {maximumFractionDigits:2})} MXN`;
        document.getElementById('costo-normal').textContent = mxn(base);
        document.getElementById('monto-beca').textContent = `${mxn(beca)} (${Math.round(p*100)}%)`;
        document.getElementById('cuota-final').textContent = mxn(final);
    });
}

// Formulario de contacto
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        document.getElementById('contact-status').textContent = '¡Gracias! Tu mensaje fue registrado.';
    });
}