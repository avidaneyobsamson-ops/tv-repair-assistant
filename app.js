// TV Repair Assistant - Complete Application Logic

// ============ OFFLINE REPAIR DATABASE ============
const repairDatabase = {
    // Samsung specific
    'samsung vertical lines': {
        diagnosis: '🔧 T-CON Board or Panel Driver IC Failure',
        tests: [
            'Reseat both ribbon cables between T-CON board and panel',
            'Swap left and right ribbon cables - if lines move, T-CON board is faulty',
            'Check T-CON board voltages: VGH (25-30V), VGL (-5 to -8V), VDD (3.3V)',
            'Try freezing T-CON main IC with canned air - temporary fix confirms issue'
        ],
        repair: [
            'Replace T-CON board (part numbers: BN96-xxxxx, BN41-xxxxx)',
            'If lines remain after T-CON replacement, panel has failed',
            'Samsung panels often have replaceable driver ICs on ribbon cables'
        ],
        parts: ['T-CON board', 'Ribbon cable set (FPC)'],
        difficulty: 'Intermediate'
    },
    
    'lg horizontal lines': {
        diagnosis: '🔧 Gate Driver IC Failure on Panel Edge',
        tests: [
            'Gently press on the TV bezel near the line location',
            'If line changes or disappears, it\'s a bonding issue',
            'Measure gate driver voltages on the panel edge PCB',
            'Lines that span full width indicate open gate driver'
        ],
        repair: [
            'Professional TAB bonding machine required for repair',
            'Some LG models have replaceable COF (Chip on Film)',
            'Panel replacement is the most practical solution for most users'
        ],
        parts: ['Complete panel assembly', 'COF bonding service'],
        difficulty: 'Expert'
    },
    
    'no backlight': {
        diagnosis: '💡 LED Backlight Strip Failure',
        tests: [
            'Shine a bright flashlight at the screen - can you see a faint image?',
            'Measure voltage at LED connector - should be 50-150V DC',
            'If voltage present but no light, LED strips are open',
            'Test each LED strip individually with an LED tester'
        ],
        repair: [
            'Replace ALL LED strips (not just the failed ones)',
            'Watch for TV model specific disassembly videos',
            'Use suction cups to safely remove the LCD panel',
            'LED strips typically cost $20-50 for the full set'
        ],
        parts: ['Complete LED strip kit', 'LED driver board', 'Diffuser sheets'],
        difficulty: 'Hard'
    },
    
    'half screen dark': {
        diagnosis: '🌓 Failed LED String on Dark Side',
        tests: [
            'Dark side is consistent and symmetrical',
            'Measure resistance of each LED string connector',
            'Open circuit on the dark side confirms failure',
            'Swap left and right LED connectors if possible to isolate'
        ],
        repair: [
            'Replace complete LED strip set (both sides)',
            'Failure on one side means others will fail soon',
            'Check for burnt connectors or melted plastic'
        ],
        parts: ['Full LED strip kit for your TV model'],
        difficulty: 'Hard'
    },
    
    'flickering': {
        diagnosis: '⚡ Power Supply Capacitor Failure',
        tests: [
            'Visually inspect power supply for bulging capacitors',
            'Monitor voltage rails with multimeter - unstable readings?',
            'Flickering worse when cold? Capacitors failing',
            'Tap capacitors gently - if flickering changes, replace them'
        ],
        repair: [
            'Replace ALL electrolytic capacitors on power supply board',
            'Use LOW ESR capacitors (Nichicon, Panasonic, Rubycon)',
            'Common values: 1000-2200uF at 10-35V',
            'Also check solder joints on power supply'
        ],
        parts: ['Capacitor kit (Low ESR)', 'Power supply board'],
        difficulty: 'Intermediate'
    },
    
    'no power': {
        diagnosis: '🔌 Power Supply Primary Side Failure',
        tests: [
            'Check main fuse on power board - should be continuous',
            'Measure standby voltage (5V STB) - required for TV to turn on',
            'Check bridge rectifier and main MOSFETs',
            'Large capacitor should have ~160V DC (120V countries) or 340V (230V)'
        ],
        repair: [
            'Replace blown fuse (check for shorts first)',
            'Replace bulging capacitors and burnt resistors',
            'Consider replacing entire power supply board ($30-60)',
            'Never bypass safety features or use incorrect fuse rating'
        ],
        parts: ['Power supply board', 'Fuse 3.15A 250V', 'Capacitor kit'],
        difficulty: 'Intermediate'
    },
    
    'red tint': {
        diagnosis: '🔴 LED Aging or White Balance Issue',
        tests: [
            'Check if red tint is uniform across screen',
            'Access service menu (varies by brand) to check white balance',
            'LED strips age and shift color temperature over time',
            'Some Sony models have known red tint issues'
        ],
        repair: [
            'Adjust white balance in service menu using colorimeter',
            'Replace LED strips if adjustment doesn\'t fix',
            'Reset to factory defaults through service menu first'
        ],
        parts: ['LED strips', 'Colorimeter for calibration'],
        difficulty: 'Advanced'
    },
    
    'ghosting double image': {
        diagnosis: '👻 T-CON Board or Panel Overdrive Issue',
        tests: [
            'Check T-CON board voltages - VGH, VGL out of spec?',
            'Try freezing T-CON main processor IC',
            'Check LVDS cable connections to main board',
            'Test with known good T-CON board if available'
        ],
        repair: [
            'Replace T-CON board (exact model match required)',
            'If persists, main board or panel failure',
            'Some Vizio models have firmware updates for this issue'
        ],
        parts: ['T-CON board', 'LVDS cable'],
        difficulty: 'Intermediate'
    },
    
    'vertical band shadows': {
        diagnosis: '📊 Gate Driver or Flex Cable Failure',
        tests: [
            'Bands typically 4-8 pixels wide - gate driver issue',
            'Press on bezel near band - does it change?',
            'Check T-CON output waveforms with oscilloscope',
            'Some LG models have replaceable driver ICs'
        ],
        repair: [
            'Panel replacement for permanent fix',
            'Some success with the "tape trick" on T-CON ribbon pins',
            'Professional repair shops can sometimes rebond flex cables'
        ],
        parts: ['Panel assembly'],
        difficulty: 'Expert'
    }
};

// Common replacement parts database
const commonParts = {
    'samsung': {
        tcon: ['BN96-xxxxx', 'BN41-xxxxx', 'BN97-xxxxx'],
        power: ['BN44-xxxxx', 'PDxx-xxxxx', 'BN96-xxxxx'],
        main: ['BN94-xxxxx', 'BN91-xxxxx', 'BN93-xxxxx'],
        led_strips: ['BN96-xxxxx', 'Lxx-xxxx']
    },
    'lg': {
        tcon: ['EAXxxxxxxx', '6870C-xxxxx', 'EBRxxxxxxx'],
        power: ['EAXxxxxxxx', 'LGPxxxx-xxxxx', 'EBUxxxxxxx'],
        main: ['EAXxxxxxxx', 'EBTxxxxxxx', 'EBSxxxxxxx']
    },
    'sony': {
        tcon: ['1-xxx-xxx-xx', 'A-xxxx-xxx-A', '1-980-xxx-xx'],
        power: ['1-xxx-xxx-xx', 'APS-xxx', '1-474-xxx-xx'],
        main: ['A-xxxx-xxx-A', 'MB-xxx', '1-898-xxx-xx']
    },
    'vizio': {
        tcon: ['0500-xxxx-xxxx', '3655-xxxx-xxxx'],
        power: ['0500-xxxx-xxxx', '7220-xxxx-xxxx'],
        main: ['0500-xxxx-xxxx', '3630-xxx-xxxx']
    }
};

// ============ APP STATE ============
let currentImage = null;
let isOnline = true;
let currentDiagnosisId = null;

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    loadSavedData();
    setupEventListeners();
    checkConnectivity();
    setInterval(checkConnectivity, 30000);
    loadHistory();
});

function loadSavedData() {
    const savedModel = localStorage.getItem('tv_model');
    if (savedModel) {
        document.getElementById('tvModel').value = savedModel;
    }
}

function setupEventListeners() {
    // Diagnose button
    document.getElementById('diagnoseBtn').addEventListener('click', performDiagnosis);
    
    // Camera button
    document.getElementById('cameraBtn').addEventListener('click', openCamera);
    document.getElementById('removeImageBtn').addEventListener('click', removeImage);
    
    // Copy button
    document.getElementById('copyBtn').addEventListener('click', copyToClipboard);
    
    // Clear history
    document.getElementById('clearHistoryBtn').addEventListener('click', clearHistory);
    
    // Symptom chips
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            const symptom = chip.dataset.symptom;
            const textarea = document.getElementById('symptoms');
            textarea.value = symptom;
            textarea.focus();
        });
    });
    
    // Save model on change
    document.getElementById('tvModel').addEventListener('change', (e) => {
        localStorage.setItem('tv_model', e.target.value);
    });
    
    // Feedback buttons
    document.querySelectorAll('.feedback-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const helpful = btn.dataset.helpful === 'true';
            submitFeedback(helpful);
        });
    });
}

// ============ CONNECTIVITY ============
async function checkConnectivity() {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        const response = await fetch('https://httpbin.org/status/200', {
            method: 'HEAD',
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        isOnline = response.ok;
    } catch (error) {
        isOnline = false;
    }
    
    updateStatusBadge();
}

function updateStatusBadge() {
    const statusText = document.getElementById('statusText');
    const statusDot = document.querySelector('.status-dot');
    
    if (isOnline) {
        statusText.textContent = 'Online Mode';
        statusDot.style.background = '#4caf50';
    } else {
        statusText.textContent = 'Offline Mode';
        statusDot.style.background = '#ff9800';
        
        // Show offline notification
        const notification = document.getElementById('offlineNotification');
        notification.style.display = 'flex';
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
}

// ============ CAMERA FUNCTIONS ============
function openCamera() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            currentImage = file;
            const reader = new FileReader();
            reader.onload = (e) => {
                const preview = document.getElementById('previewImg');
                preview.src = e.target.result;
                document.getElementById('imagePreview').style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

function removeImage() {
    currentImage = null;
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('previewImg').src = '';
}

// ============ DIAGNOSIS LOGIC ============
async function performDiagnosis() {
    const tvModel = document.getElementById('tvModel').value.trim();
    const symptoms = document.getElementById('symptoms').value.trim();
    
    if (!symptoms) {
        showToast('Please describe the symptoms', 'warning');
        return;
    }
    
    showLoading(true);
    
    try {
        let diagnosis;
        
        if (isOnline) {
            try {
                diagnosis = await onlineDiagnosis(tvModel, symptoms, currentImage);
            } catch (error) {
                console.log('Online diagnosis failed, using offline');
                diagnosis = offlineDiagnosis(tvModel, symptoms);
                showToast('Using offline repair database', 'info');
            }
        } else {
            diagnosis = offlineDiagnosis(tvModel, symptoms);
        }
        
        displayResult(diagnosis);
        saveToHistory(tvModel, symptoms, diagnosis);
        
    } catch (error) {
        console.error('Diagnosis error:', error);
        showToast('Diagnosis failed. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

function offlineDiagnosis(tvModel, symptoms) {
    const symptomsLower = symptoms.toLowerCase();
    let matched = false;
    let result = '';
    
    // Try to match with database
    for (const [key, data] of Object.entries(repairDatabase)) {
        if (symptomsLower.includes(key.split(' ')[0]) || 
            symptomsLower.includes(key)) {
            
            result = formatDiagnosis(data, tvModel);
            matched = true;
            break;
        }
    }
    
    // If no match, provide general guidance
    if (!matched) {
        result = generateGeneralDiagnosis(symptoms, tvModel);
    }
    
    // Add safety warning
    result += '\n\n' + getSafetyWarning();
    
    return result;
}

function formatDiagnosis(data, tvModel) {
    let output = `${data.diagnosis}\n\n`;
    
    output += `📋 DIAGNOSTIC TESTS:\n`;
    data.tests.forEach(test => {
        output += `• ${test}\n`;
    });
    
    output += `\n🔨 REPAIR PROCEDURE:\n`;
    data.repair.forEach(step => {
        output += `• ${step}\n`;
    });
    
    if (data.parts && data.parts.length > 0) {
        output += `\n🔧 REPLACEMENT PARTS:\n`;
        data.parts.forEach(part => {
            output += `• ${part}\n`;
        });
        
        // Add specific part numbers if available
        const brand = tvModel.toLowerCase().split(' ')[0];
        if (commonParts[brand]) {
            output += `\n📦 COMMON PART NUMBERS FOR ${brand.toUpperCase()}:\n`;
            if (commonParts[brand].tcon) output += `• T-CON: ${commonParts[brand].tcon.join(', ')}\n`;
            if (commonParts[brand].power) output += `• Power: ${commonParts[brand].power.join(', ')}\n`;
            if (commonParts[brand].main) output += `• Main: ${commonParts[brand].main.join(', ')}\n`;
        }
    }
    
    output += `\n⭐ DIFFICULTY: ${data.difficulty}`;
    
    return output;
}

function generateGeneralDiagnosis(symptoms, tvModel) {
    let output = `🔍 GENERAL DIAGNOSIS FOR: ${tvModel || 'Unknown TV'}\n\n`;
    output += `Based on: "${symptoms}"\n\n`;
    
    output += `📋 START WITH THESE BASIC CHECKS:\n`;
    output += `• Check all cable connections (power, HDMI, antenna)\n`;
    output += `• Try a different power outlet\n`;
    output += `• Perform a factory reset (if you can access menu)\n`;
    output += `• Test with a different source device\n\n`;
    
    output += `🔧 COMMON FAILURE POINTS:\n`;
    output += `• Power supply: Look for bulging capacitors\n`;
    output += `• Backlight: Shine flashlight on screen to check for image\n`;
    output += `• T-CON board: Check for proper voltages (VGH, VGL)\n`;
    output += `• Main board: Listen for clicking relays or fan noise\n\n`;
    
    output += `🛠️ TROUBLESHOOTING STEPS:\n`;
    output += `1. Unplug TV for 10 minutes to reset\n`;
    output += `2. Inspect all boards for visible damage (burn marks, bulging caps)\n`;
    output += `3. Reseat all internal ribbon cables\n`;
    output += `4. Test with known good power supply/T-CON board if available\n\n`;
    
    output += `💡 TIP: Search YouTube for "${tvModel} repair" for model-specific guides\n`;
    
    return output;
}

async function onlineDiagnosis(tvModel, symptoms, image) {
    // You can replace this with your actual API endpoint
    // For now, we'll use a simulated API or fallback to offline
    
    // Simulate API call - replace with your actual backend
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // For demo, use offline diagnosis
            // In production, replace with fetch to your API
            resolve(offlineDiagnosis(tvModel, symptoms));
        }, 1500);
    });
    
    /* REAL API IMPLEMENTATION:
    const formData = new FormData();
    formData.append('tv_model', tvModel);
    formData.append('symptoms', symptoms);
    if (image) formData.append('image', image);
    
    const response = await fetch('https://your-api.com/diagnose', {
        method: 'POST',
        body: formData
    });
    
    if (!response.ok) throw new Error('API request failed');
    const data = await response.json();
    return data.diagnosis;
    */
}

function getSafetyWarning() {
    return `⚠️ CRITICAL SAFETY WARNINGS ⚠️

1. TV power supplies contain capacitors that can hold 400V+ for WEEKS after unplugging
2. Always discharge main capacitors using a 10W 100kΩ resistor
3. Never work on a TV while plugged in
4. LED strips are EXTREMELY bright - never power without diffuser
5. LCD panels are fragile - use suction cups for removal
6. Lead-free solder requires higher iron temperature (370°C/700°F)
7. If unsure about any step, consult a professional repair service

DISCLAIMER: This assistant provides guidance only. You assume all risks.`;
}

// ============ UI FUNCTIONS ============
function displayResult(diagnosis) {
    const resultCard = document.getElementById('resultCard');
    const resultContent = document.getElementById('resultContent');
    
    // Format the diagnosis with markdown-like styling
    let formatted = diagnosis
        .replace(/\n/g, '<br>')
        .replace(/•/g, '•')
        .replace(/⚠️/g, '<span style="color:#ff4444">⚠️</span>')
        .replace(/📋/g, '<span style="color:#4caf50">📋</span>')
        .replace(/🔨/g, '<span style="color:#ff9800">🔨</span>')
        .replace(/🔧/g, '<span style="color:#2196f3">🔧</span>')
        .replace(/📦/g, '<span style="color:#9c27b0">📦</span>')
        .replace(/💡/g, '<span style="color:#ffeb3b">💡</span>');
    
    resultContent.innerHTML = formatted;
    resultCard.style.display = 'block';
    
    // Scroll to result
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Generate unique ID for this diagnosis
    currentDiagnosisId = Date.now().toString();
}

function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    overlay.style.display = show ? 'flex' : 'none';
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ff4444' : type === 'warning' ? '#ff9800' : '#4caf50'};
        color: white;
        padding: 12px;
        border-radius: 8px;
        text-align: center;
        z-index: 2000;
        animation: slideUp 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

async function copyToClipboard() {
    const content = document.getElementById('resultContent').innerText;
    try {
        await navigator.clipboard.writeText(content);
        showToast('Diagnosis copied to clipboard!', 'success');
    } catch (err) {
        showToast('Failed to copy', 'error');
    }
}

// ============ HISTORY MANAGEMENT ============
function saveToHistory(tvModel, symptoms, diagnosis) {
    const history = getHistory();
    const record = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        tvModel: tvModel,
        symptoms: symptoms.substring(0, 100),
        diagnosis: diagnosis.substring(0, 500)
    };
    
    history.unshift(record);
    // Keep only last 20 records
    while (history.length > 20) history.pop();
    
    localStorage.setItem('repair_history', JSON.stringify(history));
    loadHistory();
}

function getHistory() {
    const history = localStorage.getItem('repair_history');
    return history ? JSON.parse(history) : [];
}

function loadHistory() {
    const history = getHistory();
    const historyList = document.getElementById('historyList');
    
    if (history.length === 0) {
        historyList.innerHTML = '<div class="empty-history">No repair history yet. Diagnose a TV to get started.</div>';
        return;
    }
    
    historyList.innerHTML = history.map(record => `
        <div class="history-item" data-id="${record.id}">
            <div class="history-date">${new Date(record.timestamp).toLocaleDateString()} ${new Date(record.timestamp).toLocaleTimeString()}</div>
            <div class="history-symptoms">${escapeHtml(record.symptoms)}</div>
            <div class="history-model">📺 ${escapeHtml(record.tvModel || 'Unknown model')}</div>
        </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.dataset.id);
            const record = history.find(h => h.id === id);
            if (record) {
                document.getElementById('tvModel').value = record.tvModel;
                document.getElementById('symptoms').value = record.symptoms;
                displayResult(record.diagnosis);
            }
        });
    });
}

function clearHistory() {
    if (confirm('Are you sure you want to clear all repair history?')) {
        localStorage.removeItem('repair_history');
        loadHistory();
        showToast('History cleared', 'success');
    }
}

function submitFeedback(helpful) {
    if (currentDiagnosisId) {
        // Store feedback in localStorage for analysis
        const feedback = JSON.parse(localStorage.getItem('feedback') || '[]');
        feedback.push({
            id: currentDiagnosisId,
            helpful: helpful,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('feedback', JSON.stringify(feedback.slice(-50)));
        
        showToast('Thank you for your feedback!', 'success');
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============ SERVICE WORKER REGISTRATION ============
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registered');
        }).catch(err => {
            console.log('ServiceWorker registration failed:', err);
        });
    });
}
