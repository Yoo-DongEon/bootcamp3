// DOM 요소 가져오기
const timeDisplay = document.getElementById('time-display');
const batteryStatus = document.getElementById('battery-status');
const addAlarmBtn = document.getElementById('add-alarm-btn');
const hourInput = document.getElementById('hour-input');
const minInput = document.getElementById('min-input');
const secInput = document.getElementById('sec-input');
const alarmList = document.getElementById('alarm-list');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const projectContainer = document.getElementById('project-container');

// 상태 변수 초기화
let battery = 100;
let alarms = []; // 알람 목록 배열

// --- FR1: 시간 표시 및 배터리 감소 ---
function updateClock() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const currentTimeString = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    const currentAlarmString = `${hours}:${minutes}:${seconds}`;

    if (battery > 0) {
        timeDisplay.textContent = currentTimeString;
    }

    // 알람 시간 확인
    if (alarms.includes(currentAlarmString)) {
        alert(`알람! ${currentAlarmString}`);
        // 울린 알람은 목록에서 제거
        alarms = alarms.filter(alarm => alarm !== currentAlarmString);
        updateAlarmList();
    }
}

function updateBattery() {
    if (battery > 0) {
        battery--;
        batteryStatus.textContent = `배터리 : ${battery}%`;
        // 배터리 잔량에 따라 배경 그라데이션을 업데이트
        batteryStatus.style.background = `linear-gradient(to right, lightgreen ${battery}%, white ${battery}%)`;
    } else {
        // --- FR2: 배터리가 0%가 되면 시간 숨김 ---
        batteryStatus.textContent = `배터리 : 0%`;
        batteryStatus.style.background = 'white';
        
        timeDisplay.style.backgroundColor = 'black';
        timeDisplay.style.color = 'black';
        clearInterval(batteryInterval); // 배터리 업데이트 중단
    }
}

// --- FR3 & FR4: 알람 추가 및 업데이트 (최대 3개) ---
function addAlarm() {
    // 입력값의 유효성 검사 강화
    const hourVal = parseInt(hourInput.value, 10);
    const minVal = parseInt(minInput.value, 10);
    const secVal = parseInt(secInput.value, 10);

    if (isNaN(hourVal) || isNaN(minVal) || isNaN(secVal) || 
        hourVal < 0 || hourVal > 23 || 
        minVal < 0 || minVal > 59 || 
        secVal < 0 || secVal > 59) {
        alert('올바른 시(0-23), 분(0-59), 초(0-59)를 입력해주세요.');
        return;
    }

    if (alarms.length >= 3) {
        alert('알람은 최대 3개까지 추가할 수 있습니다.');
        return;
    }

    const newAlarm = `${String(hourVal).padStart(2, '0')}:${String(minVal).padStart(2, '0')}:${String(secVal).padStart(2, '0')}`;
    
    if (alarms.includes(newAlarm)) {
        alert('이미 등록된 알람입니다.');
        return;
    }
    
    alarms.push(newAlarm);
    updateAlarmList();
    
    // 입력 필드 초기화
    hourInput.value = '';
    minInput.value = '';
    secInput.value = '';
}

function updateAlarmList() {
    alarmList.innerHTML = ''; // 기존 목록 초기화
    alarms.sort().forEach(alarm => {
        const alarmItem = document.createElement('div');
        alarmItem.textContent = alarm;
        alarmList.appendChild(alarmItem);
    });
}

// --- FR5: 본인만의 기능 (다크 모드) ---
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    projectContainer.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        darkModeToggle.textContent = '라이트 모드';
    } else {
        darkModeToggle.textContent = '다크 모드';
    }
}

// 이벤트 리스너 등록
addAlarmBtn.addEventListener('click', addAlarm);
darkModeToggle.addEventListener('click', toggleDarkMode);

// 1초마다 시간과 배터리 업데이트
setInterval(updateClock, 1000);
const batteryInterval = setInterval(updateBattery, 1000);

// 페이지 로드 시 초기 상태 설정
updateClock();
updateBattery();