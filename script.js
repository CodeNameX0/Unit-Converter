// 단위 변환 데이터
const conversionData = {
  length: {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    inch: 0.0254,
    ft: 0.3048,
    yard: 0.9144,
    mile: 1609.34,
    nanometer: 1e-9,
    'light-year': 9.461e15,
    AU: 1.496e11
  },
  weight: {
    mg: 0.000001,
    g: 0.001,
    kg: 1,
    ton: 1000,
    lb: 0.453592,
    oz: 0.0283495,
    stone: 6.35029,
    carat: 0.0002,
    amu: 1.66054e-27
  },
  temperature: {
    c: { offset: 0, scale: 1 },
    f: { offset: 32, scale: 9/5 },
    k: { offset: 273.15, scale: 1 },
    r: { offset: 491.67, scale: 9/5 }
  },
  area: {
    mm2: 0.000001,
    cm2: 0.0001,
    m2: 1,
    km2: 1000000,
    acre: 4046.86,
    hectare: 10000,
    ft2: 0.092903,
    yd2: 0.836127,
    mi2: 2590000
  },
  time: {
    ms: 0.001,
    s: 1,
    min: 60,
    hr: 3600,
    day: 86400,
    week: 604800,
    month: 2629746,
    year: 31556952,
    decade: 315569520,
    century: 3155695200
  },
  volume: {
    ml: 0.001,
    l: 1,
    m3: 1000,
    cm3: 0.001,
    gallon: 3.78541,
    quart: 0.946353,
    pint: 0.473176,
    cup: 0.236588,
    tbsp: 0.0147868,
    tsp: 0.00492892,
    barrel: 158.987
  },
  energy: {
    J: 1,
    kJ: 1000,
    cal: 4.184,
    kcal: 4184,
    Wh: 3600,
    kWh: 3600000,
    BTU: 1055.06,
    eV: 1.60218e-19
  },
  power: {
    W: 1,
    kW: 1000,
    MW: 1000000,
    hp: 745.7
  },
  pressure: {
    Pa: 1,
    kPa: 1000,
    atm: 101325,
    bar: 100000,
    psi: 6894.76,
    torr: 133.322,
    mmHg: 133.322
  },
  speed: {
    'ms': 1,
    'kmh': 0.277778,
    'mph': 0.44704,
    'knot': 0.514444
  },
  data: {
    bit: 0.125,
    byte: 1,
    KB: 1024,
    MB: 1048576,
    GB: 1073741824,
    TB: 1099511627776,
    PB: 1125899906842624
  }
};

// 단위 옵션
const unitOptions = {
  length: [
    { value: 'mm', label: '밀리미터 (mm)' },
    { value: 'cm', label: '센티미터 (cm)' },
    { value: 'm', label: '미터 (m)' },
    { value: 'km', label: '킬로미터 (km)' },
    { value: 'inch', label: '인치 (inch)' },
    { value: 'ft', label: '피트 (ft)' },
    { value: 'yard', label: '야드 (yard)' },
    { value: 'mile', label: '마일 (mile)' },
    { value: 'nanometer', label: '나노미터 (nm)' },
    { value: 'light-year', label: '광년 (ly)' },
    { value: 'AU', label: '천문단위 (AU)' }
  ],
  weight: [
    { value: 'mg', label: '밀리그램 (mg)' },
    { value: 'g', label: '그램 (g)' },
    { value: 'kg', label: '킬로그램 (kg)' },
    { value: 'ton', label: '톤 (ton)' },
    { value: 'lb', label: '파운드 (lb)' },
    { value: 'oz', label: '온스 (oz)' },
    { value: 'stone', label: '스톤 (stone)' },
    { value: 'carat', label: '캐럿 (carat)' },
    { value: 'amu', label: '원자질량단위 (amu)' }
  ],
  temperature: [
    { value: 'c', label: '섭씨 (°C)' },
    { value: 'f', label: '화씨 (°F)' },
    { value: 'k', label: '켈빈 (K)' },
    { value: 'r', label: '랭킨 (°R)' }
  ],
  area: [
    { value: 'mm2', label: '제곱밀리미터 (mm²)' },
    { value: 'cm2', label: '제곱센티미터 (cm²)' },
    { value: 'm2', label: '제곱미터 (m²)' },
    { value: 'km2', label: '제곱킬로미터 (km²)' },
    { value: 'acre', label: '에이커 (acre)' },
    { value: 'hectare', label: '헥타르 (ha)' },
    { value: 'ft2', label: '제곱피트 (ft²)' },
    { value: 'yd2', label: '제곱야드 (yd²)' },
    { value: 'mi2', label: '제곱마일 (mi²)' }
  ],
  time: [
    { value: 'ms', label: '밀리초 (ms)' },
    { value: 's', label: '초 (s)' },
    { value: 'min', label: '분 (min)' },
    { value: 'hr', label: '시간 (hr)' },
    { value: 'day', label: '일 (day)' },
    { value: 'week', label: '주 (week)' },
    { value: 'month', label: '월 (month)' },
    { value: 'year', label: '년 (year)' },
    { value: 'decade', label: '10년 (decade)' },
    { value: 'century', label: '100년 (century)' }
  ],
  volume: [
    { value: 'ml', label: '밀리리터 (ml)' },
    { value: 'l', label: '리터 (l)' },
    { value: 'm3', label: '세제곱미터 (m³)' },
    { value: 'cm3', label: '세제곱센티미터 (cm³)' },
    { value: 'gallon', label: '갤런 (gallon)' },
    { value: 'quart', label: '쿼트 (quart)' },
    { value: 'pint', label: '파인트 (pint)' },
    { value: 'cup', label: '컵 (cup)' },
    { value: 'tbsp', label: '테이블스푼 (tbsp)' },
    { value: 'tsp', label: '티스푼 (tsp)' },
    { value: 'barrel', label: '배럴 (barrel)' }
  ],
  energy: [
    { value: 'J', label: '줄 (J)' },
    { value: 'kJ', label: '킬로줄 (kJ)' },
    { value: 'cal', label: '칼로리 (cal)' },
    { value: 'kcal', label: '킬로칼로리 (kcal)' },
    { value: 'Wh', label: '와트시 (Wh)' },
    { value: 'kWh', label: '킬로와트시 (kWh)' },
    { value: 'BTU', label: '영국열단위 (BTU)' },
    { value: 'eV', label: '전자볼트 (eV)' }
  ],
  power: [
    { value: 'W', label: '와트 (W)' },
    { value: 'kW', label: '킬로와트 (kW)' },
    { value: 'MW', label: '메가와트 (MW)' },
    { value: 'hp', label: '마력 (hp)' }
  ],
  pressure: [
    { value: 'Pa', label: '파스칼 (Pa)' },
    { value: 'kPa', label: '킬로파스칼 (kPa)' },
    { value: 'atm', label: '기압 (atm)' },
    { value: 'bar', label: '바 (bar)' },
    { value: 'psi', label: '파운드/인치² (psi)' },
    { value: 'torr', label: '토르 (torr)' },
    { value: 'mmHg', label: '밀리미터 수은주 (mmHg)' }
  ],
  speed: [
    { value: 'ms', label: '미터/초 (m/s)' },
    { value: 'kmh', label: '킬로미터/시간 (km/h)' },
    { value: 'mph', label: '마일/시간 (mph)' },
    { value: 'knot', label: '노트 (knot)' }
  ],
  data: [
    { value: 'bit', label: '비트 (bit)' },
    { value: 'byte', label: '바이트 (byte)' },
    { value: 'KB', label: '킬로바이트 (KB)' },
    { value: 'MB', label: '메가바이트 (MB)' },
    { value: 'GB', label: '기가바이트 (GB)' },
    { value: 'TB', label: '테라바이트 (TB)' },
    { value: 'PB', label: '페타바이트 (PB)' }
  ]
};

let currentCategory = 'length';

// 변환 함수
function convert(value, from, to, category) {
  if (isNaN(value)) return null;
  
  if (category === 'temperature') {
    return convertTemperature(value, from, to);
  }
  
  const data = conversionData[category];
  if (!data[from] || !data[to]) return null;
  
  const valueInBase = value * data[from];
  return valueInBase / data[to];
}

function convertTemperature(value, from, to) {
  let celsius;
  
  // 입력값을 섭씨로 변환
  switch(from) {
    case 'c': celsius = value; break;
    case 'f': celsius = (value - 32) * 5/9; break;
    case 'k': celsius = value - 273.15; break;
    case 'r': celsius = (value - 491.67) * 5/9; break;
    default: return null;
  }
  
  // 섭씨에서 목표 단위로 변환
  switch(to) {
    case 'c': return celsius;
    case 'f': return celsius * 9/5 + 32;
    case 'k': return celsius + 273.15;
    case 'r': return celsius * 9/5 + 491.67;
    default: return null;
  }
}

// UI 업데이트 함수
function updateUnitOptions(category) {
  const inputSelect = document.getElementById('inputUnit');
  const outputSelect = document.getElementById('outputUnit');
  const options = unitOptions[category];
  
  inputSelect.innerHTML = '';
  outputSelect.innerHTML = '';
  
  options.forEach(option => {
    const inputOption = new Option(option.label, option.value);
    const outputOption = new Option(option.label, option.value);
    inputSelect.add(inputOption);
    outputSelect.add(outputOption);
  });
  
  // 기본값 설정
  if (options.length > 1) {
    outputSelect.selectedIndex = 1;
  }
}

function performConversion() {
  const inputValue = parseFloat(document.getElementById('inputValue').value);
  const inputUnit = document.getElementById('inputUnit').value;
  const outputUnit = document.getElementById('outputUnit').value;
  const outputValueInput = document.getElementById('outputValue');
  const resultDiv = document.getElementById('result');

  if (isNaN(inputValue)) {
    resultDiv.textContent = '숫자를 입력하세요.';
    outputValueInput.value = '';
    return;
  }

  const result = convert(inputValue, inputUnit, outputUnit, currentCategory);
  if (result === null) {
    resultDiv.textContent = '단위 변환 오류';
    outputValueInput.value = '';
  } else {
    const formattedResult = Number(result.toFixed(6));
    outputValueInput.value = formattedResult;
    
    const inputUnitLabel = unitOptions[currentCategory].find(u => u.value === inputUnit)?.label || inputUnit;
    const outputUnitLabel = unitOptions[currentCategory].find(u => u.value === outputUnit)?.label || outputUnit;
    
    resultDiv.textContent = `${inputValue} ${inputUnitLabel} = ${formattedResult} ${outputUnitLabel}`;
  }
}

// 이벤트 리스너
document.addEventListener('DOMContentLoaded', function() {
  // 카테고리 탭 이벤트
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      currentCategory = this.dataset.category;
      updateUnitOptions(currentCategory);
      
      // 입력값 초기화
      document.getElementById('inputValue').value = '';
      document.getElementById('outputValue').value = '';
      document.getElementById('result').textContent = '';
    });
  });

  // 입력값 변경 시 자동 변환
  document.getElementById('inputValue').addEventListener('input', performConversion);
  document.getElementById('inputUnit').addEventListener('change', performConversion);
  document.getElementById('outputUnit').addEventListener('change', performConversion);

  // 빠른 변환 버튼
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const fromUnit = this.dataset.from;
      const toUnit = this.dataset.to;
      
      // 해당 카테고리 찾기
      let targetCategory = null;
      for (const [category, options] of Object.entries(unitOptions)) {
        if (options.some(opt => opt.value === fromUnit) && options.some(opt => opt.value === toUnit)) {
          targetCategory = category;
          break;
        }
      }
      
      if (targetCategory) {
        // 카테고리 변경
        document.querySelector(`[data-category="${targetCategory}"]`).click();
        
        setTimeout(() => {
          document.getElementById('inputUnit').value = fromUnit;
          document.getElementById('outputUnit').value = toUnit;
          document.getElementById('inputValue').focus();
        }, 100);
      }
    });
  });

  // 초기 설정
  updateUnitOptions(currentCategory);
});
