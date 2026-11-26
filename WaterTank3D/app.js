// SCADA 3D AUTOMATED WATER TANK SYSTEM - ENGINE

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f131a);

const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 4.8, 10.5);
camera.lookAt(0, 2.2, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.1);
directionalLight.position.set(8, 14, 10);
directionalLight.castShadow = true;
scene.add(directionalLight);

const rimLight = new THREE.DirectionalLight(0x00b4d8, 0.6);
rimLight.position.set(-8, 5, -8);
scene.add(rimLight);

const alarmLight = new THREE.PointLight(0xffaa00, 0, 10);
alarmLight.position.set(-2.8, 4.8, 0);
scene.add(alarmLight);

const gridHelper = new THREE.GridHelper(16, 16, 0x00b4d8, 0x1e293b);
gridHelper.position.set(0, -0.4, 0);
scene.add(gridHelper);

// Hardware Meshes
const baseGeo = new THREE.BoxGeometry(7, 0.4, 6);
const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.5 });
const baseMesh = new THREE.Mesh(baseGeo, baseMat);
baseMesh.position.set(0, -0.2, 0);
scene.add(baseMesh);

const tankHeight = 4.8;
const tankRadius = 1.8;
const tankGeo = new THREE.CylinderGeometry(tankRadius, tankRadius, tankHeight, 32, 1, true);
const tankMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.3,
    roughness: 0.1,
    transmission: 0.9,
    thickness: 0.5,
    side: THREE.DoubleSide
});
const tankMesh = new THREE.Mesh(tankGeo, tankMat);
tankMesh.position.set(0, tankHeight / 2, 0);
scene.add(tankMesh);

const rimGeo = new THREE.TorusGeometry(tankRadius, 0.05, 16, 64);
const rimMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9, roughness: 0.2 });

const bottomRim = new THREE.Mesh(rimGeo, rimMat);
bottomRim.rotation.x = Math.PI / 2;
bottomRim.position.set(0, 0, 0);
scene.add(bottomRim);

const topRim = new THREE.Mesh(rimGeo, rimMat);
topRim.rotation.x = Math.PI / 2;
topRim.position.set(0, tankHeight, 0);
scene.add(topRim);

// Water Mesh
const waterGeo = new THREE.CylinderGeometry(tankRadius - 0.04, tankRadius - 0.04, 1, 32);
const waterMat = new THREE.MeshStandardMaterial({
    color: 0x00b4d8,
    transparent: true,
    opacity: 0.85,
    roughness: 0.1
});
const waterMesh = new THREE.Mesh(waterGeo, waterMat);
waterGeo.translate(0, 0.5, 0);
waterMesh.position.set(0, 0, 0);
waterMesh.scale.set(1, 0.04, 1);
scene.add(waterMesh);

const spillGeo = new THREE.CylinderGeometry(tankRadius + 0.06, tankRadius + 0.12, 1, 32, 1, true);
const spillMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75, side: THREE.DoubleSide });
const spillMesh = new THREE.Mesh(spillGeo, spillMat);
spillGeo.translate(0, -0.5, 0);
spillMesh.position.set(0, tankHeight, 0);
spillMesh.visible = false;
scene.add(spillMesh);

const puddleGeo = new THREE.CylinderGeometry(tankRadius, tankRadius + 1.2, 0.05, 32);
const puddleMat = new THREE.MeshStandardMaterial({ color: 0x0077b6, transparent: true, opacity: 0.8, roughness: 0.1 });
const puddleMesh = new THREE.Mesh(puddleGeo, puddleMat);
puddleMesh.position.set(0, 0.02, 0);
puddleMesh.visible = false;
scene.add(puddleMesh);

const pipeMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.2 });
const inletPipeGeo = new THREE.CylinderGeometry(0.15, 0.15, 2.5, 16);
const inletPipe = new THREE.Mesh(inletPipeGeo, pipeMat);
inletPipe.rotation.z = Math.PI / 2;
inletPipe.position.set(-1.2, tankHeight + 0.3, 0);
scene.add(inletPipe);

const streamGeo = new THREE.CylinderGeometry(0.08, 0.08, 1, 16);
const streamMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
const waterStream = new THREE.Mesh(streamGeo, streamMat);
waterStream.position.set(0, tankHeight / 2, 0);
waterStream.visible = false;
scene.add(waterStream);

const outletPipeGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.0, 16);
const outletPipe = new THREE.Mesh(outletPipeGeo, pipeMat);
outletPipe.rotation.z = Math.PI / 2;
outletPipe.position.set(1.5, 0.3, 0);
scene.add(outletPipe);

const boxGeo = new THREE.BoxGeometry(1.2, 1.8, 1.2);
const boxMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 });
const controlBox = new THREE.Mesh(boxGeo, boxMat);
controlBox.position.set(-2.8, 3.5, 0);
scene.add(controlBox);

const beaconGeo = new THREE.CylinderGeometry(0.2, 0.25, 0.4, 16);
const beaconMat = new THREE.MeshStandardMaterial({ color: 0xffaa00, emissive: 0x442200 });
const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
beaconMesh.position.set(-2.8, 4.6, 0);
scene.add(beaconMesh);

const sensorHeights = [0.25 * tankHeight, 0.50 * tankHeight, 0.90 * tankHeight, 1.00 * tankHeight];
const sensorMeshes = [];

sensorHeights.forEach((height) => {
    const sGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const sMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x550000 });
    const sMesh = new THREE.Mesh(sGeo, sMat);
    sMesh.position.set(tankRadius + 0.08, height, 0);
    scene.add(sMesh);
    sensorMeshes.push(sMesh);
});

// Logic Gates
function notGate(signal) { return signal === 1 ? 0 : 1; }
function andGate(a, b) { return (a === 1 && b === 1) ? 1 : 0; }
function orGate(a, b) { return (a === 1 || b === 1) ? 1 : 0; }

function srLatch(S, R, Q_prev) {
    if (S === 1 && R === 0) return 1;
    if (S === 0 && R === 1) return 0;
    if (S === 0 && R === 0) return Q_prev;
    return 0;
}

// Audio Synthesizer
let audioCtx = null;
let osc = null;
let gainNode = null;
let isMuted = false;

function initAudio() {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            osc = audioCtx.createOscillator();
            gainNode = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, audioCtx.currentTime);
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            osc.start();
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {}
}

function playIndustrialChime(active) {
    if (!audioCtx || isMuted) return;
    try {
        if (active) {
            const time = audioCtx.currentTime;
            const tone = Math.sin(time * 6.0) > 0 ? 520 : 660;
            const volume = Math.sin(time * 6.0) > 0 ? 0.07 : 0.0;
            osc.frequency.setValueAtTime(tone, time);
            gainNode.gain.setValueAtTime(volume, time);
        } else {
            if (gainNode) gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        }
    } catch (e) {}
}

// State
let waterLevelPercentage = 0.0;
let pumpState = 0;
let alarmState = 0;
let totalWastedLiters = 0.0;

let isInletValveOpen = false;
let isOutletValveOpen = false;
let isShutdownFaultActive = false;
let isManualInterventionActive = false;

// Event Listeners
document.getElementById("inlet-btn").addEventListener("click", () => {
    initAudio();
    if (isManualInterventionActive) isManualInterventionActive = false;
    isInletValveOpen = !isInletValveOpen;
    const btn = document.getElementById("inlet-btn");
    btn.querySelector("span:nth-child(2)").innerText = isInletValveOpen ? "[OPEN]" : "[CLOSED]";
    btn.classList.toggle("active", isInletValveOpen);
});

document.getElementById("outlet-btn").addEventListener("click", () => {
    initAudio();
    isOutletValveOpen = !isOutletValveOpen;
    const btn = document.getElementById("outlet-btn");
    btn.querySelector("span:nth-child(2)").innerText = isOutletValveOpen ? "[OPEN]" : "[CLOSED]";
    btn.classList.toggle("active", isOutletValveOpen);
});

document.getElementById("override-btn").addEventListener("click", () => {
    initAudio();
    if (isManualInterventionActive) isManualInterventionActive = false;
    isShutdownFaultActive = !isShutdownFaultActive;
    
    const btn = document.getElementById("override-btn");
    btn.querySelector("span:nth-child(2)").innerText = isShutdownFaultActive ? "[FAULT ACTIVE]" : "[NORMAL]";
    btn.classList.toggle("active", isShutdownFaultActive);
});

document.getElementById("human-btn").addEventListener("click", () => {
    initAudio();
    isManualInterventionActive = true;
    isShutdownFaultActive = false;
    isInletValveOpen = false;
    pumpState = 0;

    const btnOverride = document.getElementById("override-btn");
    btnOverride.querySelector("span:nth-child(2)").innerText = "[NORMAL]";
    btnOverride.classList.remove("active");

    const btnInlet = document.getElementById("inlet-btn");
    btnInlet.querySelector("span:nth-child(2)").innerText = "[CLOSED]";
    btnInlet.classList.remove("active");
});

document.getElementById("mute-btn").addEventListener("click", () => {
    initAudio();
    isMuted = !isMuted;
    const btn = document.getElementById("mute-btn");
    btn.querySelector("span:nth-child(2)").innerText = isMuted ? "[MUTED]" : "[UNMUTED]";
    if (isMuted && gainNode && audioCtx) {
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    }
});

// Physics Loop
let lastTime = performance.now();

function animate() {
    requestAnimationFrame(animate);

    const now = performance.now();
    const dt = (now - lastTime) / 1000.0;
    lastTime = now;

    const S0 = waterLevelPercentage >= 25.0 ? 1 : 0;
    const S1 = waterLevelPercentage >= 50.0 ? 1 : 0;
    const S2 = waterLevelPercentage >= 90.0 ? 1 : 0;
    const S3 = waterLevelPercentage >= 100.0 ? 1 : 0;

    if (S2 === 1 && isInletValveOpen && !isShutdownFaultActive) {
        isInletValveOpen = false;
        const btnInlet = document.getElementById("inlet-btn");
        btnInlet.querySelector("span:nth-child(2)").innerText = "[AUTO-CLOSED]";
        btnInlet.classList.remove("active");
    }

    const setSignal = notGate(S0);
    const resetSignal = S2;
    
    let latchState = srLatch(setSignal, resetSignal, pumpState);

    if (isManualInterventionActive) {
        pumpState = 0;
    } else if (isShutdownFaultActive) {
        pumpState = 1;
    } else {
        pumpState = andGate(notGate(S3), latchState);
    }

    const fillRate = 14.0;
    const drainRate = 8.0;

    const isPumpingWater = (pumpState === 1 && isInletValveOpen) || (isShutdownFaultActive && !isManualInterventionActive);

    const isShutdownFailure = andGate(S3, isPumpingWater ? 1 : 0);
    alarmState = isShutdownFailure;

    if (isPumpingWater) {
        waterLevelPercentage += fillRate * dt;
    }

    if (isOutletValveOpen) {
        waterLevelPercentage -= drainRate * dt;
    } else if (waterLevelPercentage > 100.0 && !isPumpingWater) {
        waterLevelPercentage -= 5.0 * dt; 
    }

    if (waterLevelPercentage < 0.0) waterLevelPercentage = 0.0;
    if (waterLevelPercentage > 150.0) waterLevelPercentage = 150.0; // Hard cap for numerical overflow tracking

    if (waterLevelPercentage > 100.0) {
        totalWastedLiters += 0.85 * dt;

        spillMesh.visible = true;
        const spillHeight = Math.min(tankHeight, (waterLevelPercentage - 100.0) * 0.5);
        spillMesh.scale.y = spillHeight;

        puddleMesh.visible = true;
        const puddleScale = Math.min(2.2, 1.0 + (totalWastedLiters * 0.04));
        puddleMesh.scale.set(puddleScale, 1, puddleScale);
    } else {
        spillMesh.visible = false;
        puddleMesh.visible = false;
    }

    // VISUAL CLAMP: Cap water cylinder scale at 100% so it stays neatly inside the glass container
    const visualHeightPercent = Math.min(100.0, waterLevelPercentage);
    const currentHeight = Math.max(0.04, (visualHeightPercent / 100.0) * tankHeight);
    waterMesh.scale.y = currentHeight;

    if (isPumpingWater) {
        waterStream.visible = true;
        const streamLength = Math.max(0.1, tankHeight - currentHeight);
        waterStream.scale.y = streamLength;
        waterStream.position.y = tankHeight - (streamLength / 2);
    } else {
        waterStream.visible = false;
    }

    const sensors = [S0, S1, S2, S3];
    sensorMeshes.forEach((mesh, idx) => {
        if (sensors[idx] === 1) {
            mesh.material.color.setHex(0x10b981);
            mesh.material.emissive.setHex(0x047857);
        } else {
            mesh.material.color.setHex(0xef4444);
            mesh.material.emissive.setHex(0x7f1d1d);
        }
    });

    if (alarmState === 1) {
        const flash = Math.sin(now * 0.012) > 0;
        alarmLight.intensity = flash ? 3.0 : 0.0;
        beaconMesh.material.emissive.setHex(flash ? 0xf59e0b : 0x451a03);
        playIndustrialChime(true);
    } else {
        alarmLight.intensity = 0.0;
        beaconMesh.material.emissive.setHex(0x451a03);
        playIndustrialChime(false);
    }

    // SCADA HUD Telemetry Updates
    const levelDisplay = document.getElementById("level-display");
    levelDisplay.innerText = waterLevelPercentage.toFixed(1) + "%";
    if(waterLevelPercentage > 100.0) {
        levelDisplay.innerText += " (OVERFLOW!)";
        levelDisplay.style.color = "#ef4444";
    } else {
        levelDisplay.style.color = "#38bdf8";
    }
    
    const pumpDisplay = document.getElementById("pump-display");
    if (isManualInterventionActive) {
        pumpDisplay.innerText = "SECURED BY OPERATOR";
        pumpDisplay.style.color = "#38bdf8";
    } else if (isShutdownFaultActive) {
        pumpDisplay.innerText = "FAULT (LOCKED ON)";
        pumpDisplay.style.color = "#f97316";
    } else {
        pumpDisplay.innerText = pumpState === 1 ? "ACTIVE (Pumping)" : "STANDBY (OFF)";
        pumpDisplay.style.color = pumpState === 1 ? "#10b981" : "#ef4444";
    }

    const alarmDisplay = document.getElementById("alarm-display");
    alarmDisplay.innerText = alarmState === 1 ? "SHUTDOWN FAILURE" : "NORMAL";
    alarmDisplay.style.color = alarmState === 1 ? "#f59e0b" : "#10b981";

    const financialCost = totalWastedLiters * 0.18;
    document.getElementById("wasted-liters").innerText = totalWastedLiters.toFixed(2) + " L";
    document.getElementById("wasted-cost").innerText = "KES " + financialCost.toFixed(2);

    const hazardDisplay = document.getElementById("hazard-status");
    if (isManualInterventionActive) {
        hazardDisplay.innerText = "MANUALLY SECURED";
        hazardDisplay.style.color = "#38bdf8";
    } else if (totalWastedLiters > 10.0) {
        hazardDisplay.innerText = "CRITICAL FLOOD HAZARD";
        hazardDisplay.style.color = "#ef4444";
    } else if (totalWastedLiters > 0.0) {
        hazardDisplay.innerText = "MINOR SPILLAGE";
        hazardDisplay.style.color = "#f59e0b";
    } else {
        hazardDisplay.innerText = "SAFE";
        hazardDisplay.style.color = "#10b981";
    }

    document.getElementById("bus-sensors").innerText = `${S3} ${S2} ${S1} ${S0}`;
    document.getElementById("bus-set").innerText = setSignal;
    document.getElementById("bus-reset").innerText = resetSignal;
    document.getElementById("bus-latch").innerText = pumpState;

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});